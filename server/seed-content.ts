import { readFileSync } from 'node:fs';
import type { DatabaseSync } from 'node:sqlite';
import { recordKinds, type SeedContent } from '../shared/types.ts';

export function readSeed(path: string): SeedContent {
  const data = JSON.parse(readFileSync(path, 'utf8')) as SeedContent;
  if (
    !Array.isArray(data.projects) ||
    !Array.isArray(data.records) ||
    !Array.isArray(data.otherActivities)
  ) {
    throw new Error(
      'content/portfolio.json: projects, records, otherActivities 배열이 필요합니다.',
    );
  }
  for (const project of data.projects) {
    if (!project.slug || !project.title || !Array.isArray(project.stack)) {
      throw new Error('프로젝트 slug, title, stack을 확인하세요.');
    }
  }
  for (const record of data.records) {
    if (!record.id || !record.title || !recordKinds.includes(record.kind)) {
      throw new Error('기록 id, title, kind를 확인하세요.');
    }
  }
  for (const activity of data.otherActivities) {
    if (!activity.slug || !activity.title) {
      throw new Error('활동 slug, title을 확인하세요.');
    }
  }
  return data;
}

// Explicit seed updates matching IDs, preserving unrelated records already in SQLite.
export function seedDatabase(db: DatabaseSync, content: SeedContent) {
  db.exec('BEGIN');
  try {
    const project = db.prepare(`INSERT INTO projects VALUES (?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(slug) DO UPDATE SET title=excluded.title, summary=excluded.summary, role=excluded.role,
      period=excluded.period, stack=excluded.stack, description=excluded.description,
      responsibilities=excluded.responsibilities, image=excluded.image, featured_order=excluded.featured_order`);
    for (const p of content.projects) {
      project.run(
        p.slug,
        p.title,
        p.summary,
        p.role,
        p.period,
        JSON.stringify(p.stack),
        p.description,
        p.responsibilities,
        p.image,
        p.featuredOrder,
      );
    }
    const record = db.prepare(`INSERT INTO records VALUES (?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET kind=excluded.kind, period=excluded.period, title=excluded.title,
      description=excluded.description, sort_order=excluded.sort_order`);
    for (const r of content.records) {
      record.run(r.id, r.kind, r.period, r.title, r.description, r.sortOrder);
    }
    const activity = db.prepare(`INSERT INTO other_activities VALUES (?,?,?,?,?,?,?,?,?)
      ON CONFLICT(slug) DO UPDATE SET title=excluded.title, summary=excluded.summary,
      period=excluded.period, category=excluded.category, role=excluded.role,
      content=excluded.content, outcomes=excluded.outcomes, sort_order=excluded.sort_order`);
    for (const a of content.otherActivities) {
      activity.run(
        a.slug,
        a.title,
        a.summary,
        a.period,
        a.category,
        a.role,
        a.content,
        a.outcomes,
        a.sortOrder,
      );
    }
    db.prepare(
      "INSERT INTO metadata VALUES ('seeded', '1') ON CONFLICT(key) DO UPDATE SET value='1'",
    ).run();
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function seedIfEmpty(db: DatabaseSync, path: string) {
  if (!db.prepare("SELECT value FROM metadata WHERE key='seeded'").get()) {
    seedDatabase(db, readSeed(path));
  }
}
