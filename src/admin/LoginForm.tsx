import { useState, type FormEvent } from 'react';
import type { AdminSession } from '../../shared/types';
import { adminApi } from './api';

export function LoginForm({
  onLogin,
  notice = '',
}: {
  onLogin: (session: AdminSession) => void;
  notice?: string;
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function submit(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError('');
    try {
      onLogin(await adminApi.login(username, password));
      setPassword('');
    } catch (e) {
      setError(e instanceof Error ? e.message : '로그인하지 못했습니다.');
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="admin-login-page">
      <section className="admin-login-card">
        <p className="admin-wordmark">
          HAJUN <span>관리자</span>
        </p>
        <h1>포트폴리오 관리</h1>
        <p className="admin-muted">콘텐츠를 작성하고 홈에 보여줄 기록을 선택하세요.</p>
        <form onSubmit={submit} className="admin-form">
          <label>
            아이디
            <input
              name="username"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
          <label>
            비밀번호
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {(error || notice) && (
            <p className="admin-error" role="alert">
              {error || notice}
            </p>
          )}
          <button className="admin-button admin-button-primary" disabled={pending}>
            {pending ? '로그인 중…' : '로그인'}
          </button>
        </form>
        <a className="admin-back-link" href="/">
          사이트로 돌아가기 ↗
        </a>
      </section>
    </div>
  );
}
