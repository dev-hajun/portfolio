import type { AdminContent, AdminSession, HomeSelection } from '../../shared/types';
import type { EntityKey } from './config';

let csrfToken = '';

export class AdminApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch('/api/admin' + path, {
    ...options,
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}),
      ...options.headers,
    },
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new AdminApiError(response.status, data.message ?? '요청을 처리하지 못했습니다.');
  }
  return response.status === 204 ? (undefined as T) : (response.json() as Promise<T>);
}

function entityPath(key: EntityKey, id?: string) {
  const path =
    key === 'projects'
      ? '/projects'
      : key === 'otherActivities'
        ? '/other-activities'
        : '/records/' + key;
  return path + (id ? '/' + encodeURIComponent(id) : '');
}

export const adminApi = {
  async session() {
    const result = await request<AdminSession>('/session');
    csrfToken = result.csrfToken ?? '';
    return result;
  },
  async login(username: string, password: string) {
    const result = await request<AdminSession>('/session', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    csrfToken = result.csrfToken ?? '';
    return result;
  },
  async logout() {
    await request<void>('/session', { method: 'DELETE' });
    csrfToken = '';
  },
  content: () => request<AdminContent>('/content'),
  home: (value: HomeSelection) =>
    request<HomeSelection>('/home', { method: 'PUT', body: JSON.stringify(value) }),
  save: (key: EntityKey, value: Record<string, unknown>, id?: string) =>
    request<AdminContent>(entityPath(key, id), {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(value),
    }),
  remove: (key: EntityKey, id: string) =>
    request<AdminContent>(entityPath(key, id), { method: 'DELETE' }),
  upload: (data: string, mime: string) =>
    request<{ url: string }>('/uploads', { method: 'POST', body: JSON.stringify({ data, mime }) }),
};
