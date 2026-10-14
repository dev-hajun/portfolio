export interface AdminConfig {
  path: string;
  username: string;
  password: string;
  sessionHours: number;
  cookieSecure: boolean;
}

export function readAdminConfig(env: NodeJS.ProcessEnv): AdminConfig {
  const path = (env.ADMIN_PATH ?? '/admin').replace(/\/+$/, '') || '/admin';
  const lowerPath = path.toLowerCase();
  if (
    !/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(path) ||
    /^\/(api|assets|uploads)(\/|$)/.test(lowerPath) ||
    [
      'about',
      'education',
      'projects',
      'awards',
      'certifications',
      'activities',
      'other-activities',
    ].some((p) => lowerPath === '/' + p || lowerPath.startsWith('/' + p + '/'))
  ) {
    throw new Error('ADMIN_PATH는 공개 페이지와 겹치지 않는 경로여야 합니다.');
  }
  const sessionHours = Number(env.ADMIN_SESSION_HOURS ?? 8);
  if (!Number.isFinite(sessionHours) || sessionHours < 1 || sessionHours > 168) {
    throw new Error('ADMIN_SESSION_HOURS는 1~168 사이여야 합니다.');
  }
  if (env.ADMIN_PASSWORD && env.ADMIN_PASSWORD.length < 8) {
    throw new Error('ADMIN_PASSWORD는 8자 이상으로 설정하세요.');
  }
  return {
    path,
    username: env.ADMIN_USERNAME ?? '',
    password: env.ADMIN_PASSWORD ?? '',
    sessionHours,
    cookieSecure: env.ADMIN_COOKIE_SECURE === 'true',
  };
}
