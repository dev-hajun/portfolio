import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import { recordKinds, type RecordKind } from '../shared/types.ts';
import { createRepository } from './repository.ts';

export function createPublicRouter(db: DatabaseSync, pageSize?: number) {
  const router = Router();
  const repo = createRepository(db, pageSize);
  router.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });
  router.get('/home', (_req, res) => {
    res.json(repo.home());
  });
  router.get('/records/:kind', (req, res) => {
    if (!recordKinds.includes(req.params.kind as RecordKind)) {
      res.status(404).json({ message: '기록을 찾을 수 없습니다.' });
      return;
    }
    res.json(repo.records(req.params.kind as RecordKind));
  });
  router.get('/projects', (req, res) => {
    res.json(repo.projects(String(req.query.q ?? ''), Number(req.query.page ?? 1)));
  });
  router.get('/projects/:slug', (req, res) => {
    const data = repo.project(req.params.slug);
    if (!data) {
      res.status(404).json({ message: '프로젝트를 찾을 수 없습니다.' });
      return;
    }
    res.json(data);
  });
  router.get('/other-activities', (req, res) => {
    res.json(
      repo.activities(
        String(req.query.q ?? ''),
        String(req.query.category ?? ''),
        Number(req.query.page ?? 1),
      ),
    );
  });
  router.get('/other-activities/:slug', (req, res) => {
    const data = repo.activity(req.params.slug);
    if (!data) {
      res.status(404).json({ message: '활동을 찾을 수 없습니다.' });
      return;
    }
    res.json(data);
  });
  return router;
}
