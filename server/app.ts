import express from 'express';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { createPublicRouter } from './public-router.ts';
import { errorHandler } from './error-handler.ts';
import { createAdminRouter } from './admin-router.ts';
import type { AdminConfig } from './admin-config.ts';

export function createApp(
  db: DatabaseSync,
  options: {
    staticDirectory?: string;
    pageSize?: number;
    admin?: AdminConfig;
    uploadsDirectory?: string;
  } = {},
) {
  const app = express();
  app.disable('x-powered-by');
  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });
  app.use('/api', (req, res, next) => {
    for (const key of ['q', 'category', 'page']) {
      const value = req.query[key];
      if (value !== undefined && (typeof value !== 'string' || value.length > 160)) {
        res.status(400).json({ message: '잘못된 검색 조건입니다.' });
        return;
      }
    }
    const page = req.query.page;
    if (
      page !== undefined &&
      (!/^[1-9]\d*$/.test(String(page)) || !Number.isSafeInteger(Number(page)))
    ) {
      res.status(400).json({ message: '페이지는 1 이상의 정수여야 합니다.' });
      return;
    }
    next();
  });
  app.use(
    '/api/admin',
    createAdminRouter(
      db,
      options.admin ?? {
        path: '/admin',
        username: '',
        password: '',
        sessionHours: 8,
        cookieSecure: false,
      },
      options.uploadsDirectory,
    ),
  );
  app.use('/api', createPublicRouter(db, options.pageSize));
  app.use('/api', (_req, res) => {
    res.status(404).json({ message: 'API를 찾을 수 없습니다.' });
  });
  if (options.uploadsDirectory) {
    app.use(
      '/uploads',
      express.static(options.uploadsDirectory, {
        dotfiles: 'deny',
        immutable: true,
        maxAge: '1y',
        setHeaders: (res) => {
          res.setHeader('X-Content-Type-Options', 'nosniff');
        },
      }),
    );
  }
  const directory = options.staticDirectory;
  if (directory && existsSync(join(directory, 'index.html'))) {
    app.use(express.static(directory));
    app.get('/{*path}', (_req, res) => {
      res.sendFile(join(directory, 'index.html'));
    });
  }
  app.use(errorHandler);
  return app;
}
