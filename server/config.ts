import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnvFile } from 'node:process';
import { readAdminConfig } from './admin-config.ts';

export const rootDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const envPath = resolve(rootDirectory, '.env');

if (existsSync(envPath)) {
  loadEnvFile(envPath);
}

export const serverConfig = {
  port: Number(process.env.PORT ?? 3001),
  host: process.env.HOST ?? '127.0.0.1',
  database: resolve(rootDirectory, process.env.DATABASE_PATH ?? 'data/portfolio.sqlite'),
  content: resolve(rootDirectory, 'content/portfolio.json'),
  staticDirectory: resolve(rootDirectory, 'dist'),
  pageSize: 6,
  uploadsDirectory: resolve(rootDirectory, process.env.UPLOADS_PATH ?? 'data/uploads'),
  admin: readAdminConfig(process.env),
};
