import type { DatabaseSync } from 'node:sqlite';
import type { AdminContent, HomeSelection, HistoryRecord, OtherActivity } from '../shared/types.ts';
import { recordKinds } from '../shared/types.ts';
import { createRepository } from './repository.ts';
import { AdminInputError, validateProject } from './admin-validation.ts';

export function createAdminRepository(db: DatabaseSync) {
  const publicRepo = createRepository(db);
  function home(): HomeSelection {
    const selected = publicRepo.home();
    return {
      featuredProjects: selected.projects.map((p) => p.slug),
      recent: {
        education: selected.education[0]?.id ?? null,
        activities: selected.activities[0]?.id ?? null,
        awards: selected.awards[0]?.id ?? null,
      },
    };
  }
  return {
    content(): AdminContent {
      return {
        projects: db
          .prepare(
            'SELECT slug FROM projects ORDER BY featured_order IS NULL, featured_order, title, slug',
          )
          .all()
          .map((r) => publicRepo.project(String(r.slug))!),
        records: recordKinds.flatMap((kind) => publicRepo.records(kind)),
        otherActivities: db
          .prepare('SELECT slug FROM other_activities ORDER BY sort_order, slug')
          .all()
          .map((r) => publicRepo.activity(String(r.slug))!),
        home: home(),
      };
    },
    saveProject(input: ReturnType<typeof validateProject>, previous?: string) {
      if (previous && !publicRepo.project(previous)) {
        return false;
      }
      if (previous) {
        db.prepare(
          `
          UPDATE projects
          SET slug = ?,
            title = ?,
            summary = ?,
            role = ?,
            period = ?,
            stack = ?,
            description = ?,
            responsibilities = ?,
            image = ?
          WHERE slug = ?
        `,
        ).run(
          input.slug,
          input.title,
          input.summary,
          input.role,
          input.period,
          JSON.stringify(input.stack),
          input.description,
          input.responsibilities,
          input.image,
          previous,
        );
      } else {
        db.prepare('INSERT INTO projects VALUES (?,?,?,?,?,?,?,?,?,NULL)').run(
          input.slug,
          input.title,
          input.summary,
          input.role,
          input.period,
          JSON.stringify(input.stack),
          input.description,
          input.responsibilities,
          input.image,
        );
      }
      return true;
    },
    deleteProject(slug: string) {
      return Number(db.prepare('DELETE FROM projects WHERE slug=?').run(slug).changes) > 0;
    },
    saveRecord(record: HistoryRecord, update: boolean) {
      if (update) {
        return (
          Number(
            db
              .prepare(
                `
          UPDATE records
          SET title = ?,
            period = ?,
            description = ?,
            sort_order = ?
          WHERE id = ? AND kind = ?
        `,
              )
              .run(
                record.title,
                record.period,
                record.description,
                record.sortOrder,
                record.id,
                record.kind,
              ).changes,
          ) > 0
        );
      }
      db.prepare('INSERT INTO records VALUES (?,?,?,?,?,?)').run(
        record.id,
        record.kind,
        record.period,
        record.title,
        record.description,
        record.sortOrder,
      );
      return true;
    },
    deleteRecord(kind: string, id: string) {
      return (
        Number(db.prepare('DELETE FROM records WHERE kind=? AND id=?').run(kind, id).changes) > 0
      );
    },
    saveActivity(input: OtherActivity, previous?: string) {
      if (previous && !publicRepo.activity(previous)) {
        return false;
      }
      const values = [
        input.slug,
        input.title,
        input.summary,
        input.period,
        input.category,
        input.role,
        input.content,
        input.outcomes,
        input.sortOrder,
      ];
      if (previous) {
        db.prepare(
          `
          UPDATE other_activities
          SET slug = ?,
            title = ?,
            summary = ?,
            period = ?,
            category = ?,
            role = ?,
            content = ?,
            outcomes = ?,
            sort_order = ?
          WHERE slug = ?
        `,
        ).run(...values, previous);
      } else {
        db.prepare('INSERT INTO other_activities VALUES (?,?,?,?,?,?,?,?,?)').run(...values);
      }
      return true;
    },
    deleteActivity(slug: string) {
      return Number(db.prepare('DELETE FROM other_activities WHERE slug=?').run(slug).changes) > 0;
    },
    saveHome(body: unknown) {
      if (!body || typeof body !== 'object') {
        throw new AdminInputError('홈 설정 형식을 확인하세요.');
      }
      const input = body as HomeSelection;
      if (
        !Array.isArray(input.featuredProjects) ||
        input.featuredProjects.length > 3 ||
        input.featuredProjects.some((v) => typeof v !== 'string') ||
        new Set(input.featuredProjects).size !== input.featuredProjects.length
      ) {
        throw new AdminInputError('주요 프로젝트는 중복 없이 최대 3개 선택하세요.');
      }
      for (const slug of input.featuredProjects) {
        if (!publicRepo.project(slug)) {
          throw new AdminInputError('프로젝트를 찾을 수 없습니다.');
        }
      }
      for (const kind of ['education', 'activities', 'awards'] as const) {
        const id = input.recent?.[kind];
        if (
          id !== null &&
          (typeof id !== 'string' ||
            !db.prepare('SELECT id FROM records WHERE id=? AND kind=?').get(id, kind))
        ) {
          throw new AdminInputError('최근 현황의 기록 분류를 확인하세요.');
        }
      }
      db.exec('BEGIN');
      try {
        db.prepare('UPDATE projects SET featured_order=NULL').run();
        input.featuredProjects.forEach((slug, i) =>
          db.prepare('UPDATE projects SET featured_order=? WHERE slug=?').run(i + 1, slug),
        );
        for (const kind of ['education', 'activities', 'awards'] as const) {
          db.prepare(
            'INSERT INTO home_selection VALUES (?,?) ON CONFLICT(kind) DO UPDATE SET record_id=excluded.record_id',
          ).run(kind, input.recent[kind]);
        }
        db.exec('COMMIT');
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
      return home();
    },
  };
}
