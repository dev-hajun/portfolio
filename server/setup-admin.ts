import { existsSync, readFileSync, writeFileSync, chmodSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';
import { rootDirectory } from './config.ts';

const path = resolve(rootDirectory, '.env');

let content = existsSync(path)
  ? readFileSync(path, 'utf8')
  : 'PORT=3001\nHOST=127.0.0.1\nDATABASE_PATH=./data/portfolio.sqlite\n';

const defaults: Record<string, string> = {
  ADMIN_PATH: '/admin',
  ADMIN_USERNAME: 'hajun',
  ADMIN_PASSWORD: randomBytes(24).toString('base64url'),
  ADMIN_SESSION_HOURS: '8',
  ADMIN_COOKIE_SECURE: 'false',
};

for (const [key, value] of Object.entries(defaults)) {
  if (!new RegExp('^' + key + '=.+$', 'm').test(content)) {
    content = content.replace(new RegExp('^' + key + '=.*$', 'm'), '');
    content = content.trimEnd() + '\n' + key + '=' + value + '\n';
  }
}

writeFileSync(path, content, { mode: 0o600 });

chmodSync(path, 0o600);

console.log(
  '관리자 설정을 .env에 저장했습니다. ADMIN_PATH, ADMIN_USERNAME, ADMIN_PASSWORD를 확인하세요. 기존 설정은 유지했습니다.',
);
