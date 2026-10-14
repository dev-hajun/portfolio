import {
  createHash,
  createHmac,
  randomBytes,
  scrypt,
  scryptSync,
  timingSafeEqual,
} from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import type { Request, RequestHandler, Response } from 'express';
import type { AdminConfig } from './admin-config.ts';

const cookieName = 'hajun_admin';

const hash = (value: string) => createHash('sha256').update(value).digest();

const equals = (a: string, b: string) => timingSafeEqual(hash(a), hash(b));

export function createAdminAuth(db: DatabaseSync, config: AdminConfig) {
  const enabled = Boolean(config.username && config.password);
  const salt = randomBytes(16);
  const passwordHash = scryptSync(config.password, salt, 64);
  const credentialKey = hash(config.username + '\0' + config.password);
  const tokenHash = (token: string) =>
    createHmac('sha256', credentialKey).update(token).digest('hex');
  const cookie = {
    httpOnly: true,
    sameSite: 'strict' as const,
    secure: config.cookieSecure,
    path: '/api/admin',
  };
  const attempts = new Map<string, { count: number; until: number }>();
  function session(req: Request) {
    db.prepare('DELETE FROM admin_sessions WHERE expires_at<=?').run(Date.now());
    const raw =
      (req.headers.cookie ?? '')
        .split(';')
        .map((v) => v.trim())
        .find((v) => v.startsWith(cookieName + '='))
        ?.slice(cookieName.length + 1) ?? '';
    if (!/^[a-f0-9]{64}$/.test(raw)) {
      return null;
    }
    const row = db
      .prepare('SELECT * FROM admin_sessions WHERE token_hash=? AND username=? AND expires_at>?')
      .get(tokenHash(raw), config.username, Date.now());
    return row
      ? {
          tokenHash: tokenHash(raw),
          username: String(row.username),
          csrfToken: String(row.csrf_token),
        }
      : null;
  }
  const origin: RequestHandler = (req, res, next) => {
    try {
      const url = new URL(req.get('origin') ?? '');
      const protocol = config.cookieSecure ? 'https:' : req.protocol + ':';
      if (
        url.host !== req.get('host') ||
        url.protocol !== protocol ||
        req.get('sec-fetch-site') === 'cross-site'
      ) {
        throw new Error();
      }
      next();
    } catch {
      res.status(403).json({ message: '허용되지 않은 요청 출처입니다.' });
    }
  };
  const requireSession: RequestHandler = (req, res, next) => {
    const current = enabled ? session(req) : null;
    if (!current) {
      res.status(401).json({ message: '관리자 로그인이 필요합니다.' });
      return;
    }
    res.locals.adminSession = current;
    next();
  };
  const csrf: RequestHandler = (req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
      next();
      return;
    }
    origin(req, res, () => {
      const current = res.locals.adminSession;
      if (!current || !equals(req.get('x-csrf-token') ?? '', current.csrfToken)) {
        res.status(403).json({ message: '인증 정보를 확인한 뒤 다시 시도하세요.' });
        return;
      }
      next();
    });
  };
  async function login(req: Request, res: Response) {
    if (!enabled) {
      res.status(503).json({ message: '서버의 관리자 설정이 필요합니다.' });
      return;
    }
    const ip = req.ip ?? 'unknown';
    const now = Date.now();
    for (const [key, value] of attempts) {
      if (value.until <= now) {
        attempts.delete(key);
      }
    }
    const attempt = attempts.get(ip);
    if (attempt && attempt.count >= 5) {
      res.setHeader('Retry-After', Math.ceil((attempt.until - now) / 1000));
      res.status(429).json({ message: '로그인 시도가 많습니다. 15분 후 다시 시도하세요.' });
      return;
    }
    const { username, password } = req.body ?? {};
    if (
      typeof username !== 'string' ||
      typeof password !== 'string' ||
      username.length > 128 ||
      password.length > 512
    ) {
      res.status(400).json({ message: '아이디와 비밀번호를 입력하세요.' });
      return;
    }
    const candidate = await new Promise<Buffer>((resolve, reject) =>
      scrypt(password, salt, 64, (error, key) => (error ? reject(error) : resolve(key))),
    );
    if (!timingSafeEqual(candidate, passwordHash) || !equals(username, config.username)) {
      attempts.set(ip, {
        count: (attempt?.count ?? 0) + 1,
        until: attempt?.until ?? now + 15 * 60_000,
      });
      res.status(401).json({ message: '아이디 또는 비밀번호가 올바르지 않습니다.' });
      return;
    }
    attempts.delete(ip);
    const previous = session(req);
    if (previous) {
      db.prepare('DELETE FROM admin_sessions WHERE token_hash=?').run(previous.tokenHash);
    }
    const token = randomBytes(32).toString('hex');
    const csrfToken = randomBytes(32).toString('hex');
    const maxAge = config.sessionHours * 3600_000;
    db.prepare('INSERT INTO admin_sessions VALUES (?,?,?,?)').run(
      tokenHash(token),
      config.username,
      csrfToken,
      Date.now() + maxAge,
    );
    res.cookie(cookieName, token, { ...cookie, maxAge });
    res.json({ authenticated: true, username: config.username, csrfToken });
  }
  function logout(req: Request, res: Response) {
    const current = session(req);
    if (current) {
      db.prepare('DELETE FROM admin_sessions WHERE token_hash=?').run(current.tokenHash);
    }
    res.clearCookie(cookieName, cookie);
    res.status(204).end();
  }
  return { enabled, origin, requireSession, csrf, login, logout, session };
}
