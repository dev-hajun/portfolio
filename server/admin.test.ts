import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AddressInfo } from 'node:net';
import { createDatabase } from './database.ts';
import { readSeed, seedDatabase } from './seed-content.ts';
import { createApp } from './app.ts';
import { serverConfig } from './config.ts';
import { readAdminConfig } from './admin-config.ts';
import type { AdminContent, HomeSelection } from '../shared/types.ts';

const config = {
  path: '/private-admin',
  username: 'qa-admin',
  password: 'test-password-for-admin-only',
  sessionHours: 8,
  cookieSecure: false,
};

async function withServer(
  run: (ctx: {
    base: string;
    call: (
      path: string,
      method?: string,
      body?: unknown,
      headers?: Record<string, string>,
    ) => Promise<Response>;
    login: () => Promise<{ cookie: string; csrf: string }>;
    db: ReturnType<typeof createDatabase>;
  }) => Promise<void>,
) {
  const db = createDatabase(':memory:');
  const directory = mkdtempSync(join(tmpdir(), 'hajun-admin-test-'));
  seedDatabase(db, readSeed(serverConfig.content));
  const app = createApp(db, { admin: config, uploadsDirectory: directory });
  const server = app.listen(0, '127.0.0.1');
  await new Promise<void>((resolve) => server.once('listening', resolve));
  const base = 'http://127.0.0.1:' + (server.address() as AddressInfo).port;
  const call = (
    path: string,
    method = 'GET',
    body?: unknown,
    headers: Record<string, string> = {},
  ) =>
    fetch(base + path, {
      method,
      headers: {
        Origin: base,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  const login = async () => {
    const response = await call('/api/admin/session', 'POST', {
      username: config.username,
      password: config.password,
    });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('set-cookie')!, /HttpOnly/);
    assert.match(response.headers.get('set-cookie')!, /SameSite=Strict/);
    const result = (await response.json()) as { csrfToken: string };
    return { cookie: response.headers.get('set-cookie')!.split(';')[0], csrf: result.csrfToken };
  };
  try {
    await run({ base, call, login, db });
  } finally {
    await new Promise<void>((resolve, reject) => server.close((e) => (e ? reject(e) : resolve())));
    db.close();
    rmSync(directory, { recursive: true, force: true });
  }
}

test('관리자 경로는 ENV 설정을 따르고 공개 API는 계속 접근 가능하다', async () =>
  withServer(async ({ call }) => {
    assert.deepEqual(await (await call('/api/admin/entry?path=%2Fprivate-admin')).json(), {
      isAdmin: true,
    });
    assert.deepEqual(await (await call('/api/admin/entry?path=%2Fadmin')).json(), {
      isAdmin: false,
    });
    assert.equal((await call('/api/home')).status, 200);
    assert.equal((await call('/api/admin/content')).status, 401);
    assert.equal((await call('/api/admin/projects', 'POST', {})).status, 401);
  }));

test('로그인·세션·CSRF·출처 검사·로그아웃·만료를 검증한다', async () =>
  withServer(async ({ call, login, db }) => {
    assert.equal(
      (
        await call(
          '/api/admin/session',
          'POST',
          { username: config.username, password: config.password },
          { Origin: 'https://evil.example' },
        )
      ).status,
      403,
    );
    const { cookie, csrf } = await login();
    const headers = { Cookie: cookie, 'X-CSRF-Token': csrf };
    assert.equal((await call('/api/admin/content', 'GET', undefined, headers)).status, 200);
    assert.equal((await call('/api/admin/home', 'PUT', {}, { Cookie: cookie })).status, 403);
    assert.equal(
      (await call('/api/admin/home', 'PUT', {}, { ...headers, Origin: 'https://evil.example' }))
        .status,
      403,
    );
    assert.equal((await call('/api/admin/session', 'DELETE', undefined, headers)).status, 204);
    assert.equal((await call('/api/admin/content', 'GET', undefined, headers)).status, 401);
    const next = await login();
    db.prepare('UPDATE admin_sessions SET expires_at=0').run();
    assert.equal(
      (await call('/api/admin/content', 'GET', undefined, { Cookie: next.cookie })).status,
      401,
    );
  }));

test('프로젝트·모든 기록 분류·기타활동 CRUD와 홈 구성이 실제 공개 조회에 반영된다', async () =>
  withServer(async ({ call, login }) => {
    const { cookie, csrf } = await login();
    const headers = { Cookie: cookie, 'X-CSRF-Token': csrf };
    const request = (path: string, method = 'GET', body?: unknown) =>
      call('/api/admin' + path, method, body, headers);
    const project = {
      slug: 'new-project',
      title: '새 프로젝트',
      summary: '한 줄 설명',
      role: '개발',
      period: '2026',
      stack: ['React'],
      image: '',
      description: '상세',
      responsibilities: '기여',
    };
    assert.equal((await request('/projects', 'POST', project)).status, 201);
    assert.equal((await request('/projects', 'POST', project)).status, 409);
    assert.equal(
      (await request('/projects/new-project', 'PUT', { ...project, title: '수정한 프로젝트' }))
        .status,
      200,
    );
    assert.equal(
      ((await (await call('/api/projects/new-project')).json()) as { title: string }).title,
      '수정한 프로젝트',
    );
    const ids: Record<string, string> = {};
    for (const kind of ['education', 'awards', 'certifications', 'activities']) {
      const record = {
        title: '새 ' + kind,
        period: '2026',
        description: '추가 설명',
        sortOrder: 99,
      };
      const created = await request('/records/' + kind, 'POST', record);
      assert.equal(created.status, 201);
      const content = (await created.json()) as AdminContent;
      const id = content.records.find((r) => r.kind === kind && r.title === record.title)!.id;
      ids[kind] = id;
      assert.equal(
        (
          await request('/records/' + kind + '/' + id, 'PUT', {
            ...record,
            title: '수정한 ' + kind,
          })
        ).status,
        200,
      );
      const publicRecords = (await (await call('/api/records/' + kind)).json()) as {
        id: string;
        title: string;
      }[];
      assert.equal(publicRecords.find((r) => r.id === id)?.title, '수정한 ' + kind);
    }
    const home: HomeSelection = {
      featuredProjects: ['new-project', 'cck-docker'],
      recent: { education: ids.education, activities: ids.activities, awards: ids.awards },
    };
    assert.equal((await request('/home', 'PUT', home)).status, 200);
    const publicHome = (await (await call('/api/home')).json()) as {
      projects: { slug: string }[];
      education: { id: string }[];
    };
    assert.deepEqual(
      publicHome.projects.map((p) => p.slug),
      home.featuredProjects,
    );
    assert.equal(publicHome.education[0].id, ids.education);
    assert.equal(
      (await request('/home', 'PUT', { ...home, featuredProjects: ['new-project', 'new-project'] }))
        .status,
      400,
    );
    assert.equal(
      (
        await request('/home', 'PUT', {
          ...home,
          recent: { ...home.recent, awards: ids.education },
        })
      ).status,
      400,
    );
    assert.equal(
      (await request('/projects/new-project', 'PUT', { ...project, slug: 'renamed-project' }))
        .status,
      200,
    );
    assert.equal((await call('/api/projects/new-project')).status, 404);
    assert.equal((await call('/api/projects/renamed-project')).status, 200);
    for (const kind of Object.keys(ids)) {
      assert.equal((await request('/records/' + kind + '/' + ids[kind], 'DELETE')).status, 200);
    }
    assert.deepEqual(
      ((await (await call('/api/home')).json()) as { education: unknown[] }).education,
      [],
    );
    const activity = {
      slug: 'new-activity',
      title: '새 활동',
      summary: '설명',
      period: '2026',
      category: '학습·스터디',
      role: '참여',
      content: '내용',
      outcomes: '결과',
      sortOrder: 1,
    };
    assert.equal((await request('/other-activities', 'POST', activity)).status, 201);
    assert.equal(
      (
        await request('/other-activities/new-activity', 'PUT', {
          ...activity,
          title: '수정한 활동',
        })
      ).status,
      200,
    );
    assert.equal(
      ((await (await call('/api/other-activities/new-activity')).json()) as { title: string })
        .title,
      '수정한 활동',
    );
    assert.equal((await request('/other-activities/new-activity', 'DELETE')).status, 200);
    assert.equal((await request('/projects/renamed-project', 'DELETE')).status, 200);
    assert.equal((await request('/projects/renamed-project', 'DELETE')).status, 404);
  }));

test('이미지 업로드는 인증 및 파일 형식을 검사하고 로컬 URL로 제공한다', async () =>
  withServer(async ({ call, login }) => {
    const { cookie, csrf } = await login();
    const headers = { Cookie: cookie, 'X-CSRF-Token': csrf };
    const png =
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jh9sAAAAASUVORK5CYII=';
    assert.equal(
      (
        await call(
          '/api/admin/uploads',
          'POST',
          { data: png, mime: 'image/png' },
          { Cookie: cookie },
        )
      ).status,
      403,
    );
    assert.equal(
      (
        await call(
          '/api/admin/uploads',
          'POST',
          { data: Buffer.from('<svg/>').toString('base64'), mime: 'image/svg+xml' },
          headers,
        )
      ).status,
      400,
    );
    const response = await call(
      '/api/admin/uploads',
      'POST',
      { data: png, mime: 'image/png' },
      headers,
    );
    assert.equal(response.status, 201);
    const { url } = (await response.json()) as { url: string };
    assert.match(url, /^\/uploads\/[a-f0-9-]+\.png$/);
    const image = await call(url);
    assert.equal(image.status, 200);
    assert.equal(image.headers.get('x-content-type-options'), 'nosniff');
  }));

test('반복 로그인 실패는 제한한다', async () =>
  withServer(async ({ call }) => {
    for (let i = 0; i < 5; i++) {
      assert.equal(
        (await call('/api/admin/session', 'POST', { username: config.username, password: 'wrong' }))
          .status,
        401,
      );
    }
    const limited = await call('/api/admin/session', 'POST', {
      username: config.username,
      password: config.password,
    });
    assert.equal(limited.status, 429);
    assert.ok(limited.headers.get('retry-after'));
  }));

test('잘못된 관리자 환경 설정은 공개 페이지와 충돌하지 않게 거부한다', () => {
  assert.throws(() => readAdminConfig({ ADMIN_PATH: '/projects/cck-docker' }));
  assert.throws(() => readAdminConfig({ ADMIN_PATH: '/api/admin' }));
  assert.throws(() => readAdminConfig({ ADMIN_PATH: '/Projects/private' }));
  assert.throws(() => readAdminConfig({ ADMIN_PASSWORD: '1234567' }), /8자 이상/);
  assert.doesNotThrow(() => readAdminConfig({ ADMIN_PASSWORD: '12345678' }));
  assert.equal(readAdminConfig({ ADMIN_PATH: '/manage/content' }).path, '/manage/content');
});
