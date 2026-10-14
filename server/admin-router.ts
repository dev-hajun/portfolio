import express from 'express';
import { randomUUID } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import type { AdminConfig } from './admin-config.ts';
import { createImageUploadHandler } from './admin-uploads.ts';
import { createAdminAuth } from './admin-auth.ts';
import { createAdminRepository } from './admin-repository.ts';
import { validateActivity, validateProject, validateRecord } from './admin-validation.ts';

export function createAdminRouter(
  db: DatabaseSync,
  config: AdminConfig,
  uploadsDirectory?: string,
) {
  const router = express.Router();
  const auth = createAdminAuth(db, config);
  const repo = createAdminRepository(db);
  const notFound = { message: '항목을 찾을 수 없습니다.' };
  router.get('/entry', (req, res) => {
    res.json({ isAdmin: auth.enabled && req.query.path === config.path });
  });
  router.get('/session', (req, res) => {
    const current = auth.enabled ? auth.session(req) : null;
    res.json(
      current
        ? { authenticated: true, username: current.username, csrfToken: current.csrfToken }
        : { authenticated: false },
    );
  });
  router.post('/session', auth.origin, express.json({ limit: '8kb' }), auth.login);
  router.use(auth.requireSession, auth.csrf);
  router.delete('/session', auth.logout);
  router.get('/content', (_req, res) => {
    res.json(repo.content());
  });
  router.post(
    '/uploads',
    express.json({ limit: '6mb' }),
    createImageUploadHandler(uploadsDirectory),
  );
  router.use(express.json({ limit: '256kb' }));
  router.put('/home', (req, res) => {
    res.json(repo.saveHome(req.body));
  });
  router.post('/projects', (req, res) => {
    repo.saveProject(validateProject(req.body));
    res.status(201).json(repo.content());
  });
  router.put('/projects/:slug', (req, res) => {
    if (!repo.saveProject(validateProject(req.body), req.params.slug)) {
      res.status(404).json(notFound);
      return;
    }
    res.json(repo.content());
  });
  router.delete('/projects/:slug', (req, res) => {
    if (!repo.deleteProject(req.params.slug)) {
      res.status(404).json(notFound);
      return;
    }
    res.json(repo.content());
  });
  router.post('/records/:kind', (req, res) => {
    repo.saveRecord(validateRecord(req.body, req.params.kind, randomUUID()), false);
    res.status(201).json(repo.content());
  });
  router.put('/records/:kind/:id', (req, res) => {
    if (!repo.saveRecord(validateRecord(req.body, req.params.kind, req.params.id), true)) {
      res.status(404).json(notFound);
      return;
    }
    res.json(repo.content());
  });
  router.delete('/records/:kind/:id', (req, res) => {
    if (!repo.deleteRecord(req.params.kind, req.params.id)) {
      res.status(404).json(notFound);
      return;
    }
    res.json(repo.content());
  });
  router.post('/other-activities', (req, res) => {
    repo.saveActivity(validateActivity(req.body));
    res.status(201).json(repo.content());
  });
  router.put('/other-activities/:slug', (req, res) => {
    if (!repo.saveActivity(validateActivity(req.body), req.params.slug)) {
      res.status(404).json(notFound);
      return;
    }
    res.json(repo.content());
  });
  router.delete('/other-activities/:slug', (req, res) => {
    if (!repo.deleteActivity(req.params.slug)) {
      res.status(404).json(notFound);
      return;
    }
    res.json(repo.content());
  });
  return router;
}
