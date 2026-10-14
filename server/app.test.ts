import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { createDatabase } from './database.ts';
import { readSeed, seedDatabase } from './seed-content.ts';
import { createApp } from './app.ts';
import { serverConfig } from './config.ts';
import type { PageResult, ProjectSummary, Project } from '../shared/types.ts';

test('API 검색·상세·404·잘못된 쿼리 및 빈 자격증 조회', async () => {
  const db = createDatabase(':memory:');
  seedDatabase(db, readSeed(serverConfig.content));
  const app = createApp(db);
  const server = app.listen(0, '127.0.0.1');
  await new Promise<void>((resolve) => server.once('listening', resolve));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  try {
    const list = await fetch(base + '/api/projects?q=CCK&page=1');
    assert.equal(list.status, 200);
    const result = (await list.json()) as PageResult<ProjectSummary>;
    assert.equal(result.total, 2);
    assert.equal(result.pageSize, 6);
    const project = await fetch(base + '/api/projects/cck-docker');
    assert.equal(((await project.json()) as Project).role, 'Full-stack 개발 · UI/UX');
    assert.equal((await fetch(base + '/api/projects/missing')).status, 404);
    assert.equal((await fetch(base + '/api/records/missing')).status, 404);
    assert.equal((await fetch(base + '/api/missing')).status, 404);
    assert.equal((await fetch(base + '/api/projects?page=0')).status, 400);
    assert.equal((await fetch(base + '/api/projects?page=1.5')).status, 400);
    assert.equal((await fetch(base + '/api/projects?q=a&q=b')).status, 400);
    assert.deepEqual(await (await fetch(base + '/api/records/certifications')).json(), []);
  } finally {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
    db.close();
  }
});
