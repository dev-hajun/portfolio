import type { DatabaseSync, SQLInputValue } from 'node:sqlite';
import type { HomeData, PageResult, RecordKind } from '../shared/types.ts';
import {
  mapProjectSummary,
  mapProject,
  mapHistoryRecord,
  mapOtherActivity,
  type Row,
} from './row-mappers.ts';

function searchTerm(q: string) {
  return `%${q.replace(/[\\%_]/g, '\\$&')}%`;
}

export function createRepository(db: DatabaseSync, pageSize = 6) {
  function paginate<T>(
    table: 'projects' | 'other_activities',
    where: string,
    args: SQLInputValue[],
    order: string,
    requestedPage: number,
    map: (r: Row) => T,
  ): PageResult<T> {
    const total = Number(
      db.prepare(`SELECT COUNT(*) AS count FROM ${table} ${where}`).get(...args)!.count,
    );
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(Math.max(1, requestedPage), totalPages);
    const items = db
      .prepare(`SELECT * FROM ${table} ${where} ORDER BY ${order} LIMIT ? OFFSET ?`)
      .all(...args, pageSize, (page - 1) * pageSize)
      .map(map);
    return { items, total, page, pageSize, totalPages };
  }
  const records = (kind: RecordKind) =>
    db
      .prepare('SELECT * FROM records WHERE kind=? ORDER BY sort_order, id')
      .all(kind)
      .map(mapHistoryRecord);
  function recent(kind: 'education' | 'activities' | 'awards') {
    const selected = db.prepare('SELECT record_id FROM home_selection WHERE kind=?').get(kind);
    if (!selected) {
      return records(kind).slice(0, 1);
    }
    if (selected.record_id === null) {
      return [];
    }
    const row = db
      .prepare('SELECT * FROM records WHERE id=? AND kind=?')
      .get(selected.record_id, kind);
    return row ? [mapHistoryRecord(row)] : [];
  }
  return {
    records,
    home(): HomeData {
      return {
        projects: db
          .prepare(
            'SELECT * FROM projects WHERE featured_order IS NOT NULL ORDER BY featured_order, slug LIMIT 3',
          )
          .all()
          .map(mapProject),
        education: recent('education'),
        awards: recent('awards'),
        activities: recent('activities'),
      };
    },
    projects(q: string, page: number) {
      const term = searchTerm(q);
      return paginate(
        'projects',
        q ? "WHERE title LIKE ? ESCAPE '\\' OR summary LIKE ? ESCAPE '\\'" : '',
        q ? [term, term] : [],
        'featured_order IS NULL, featured_order, slug',
        page,
        mapProjectSummary,
      );
    },
    project(slug: string) {
      const row = db.prepare('SELECT * FROM projects WHERE slug=?').get(slug);
      return row ? mapProject(row) : null;
    },
    activities(q: string, category: string, page: number) {
      const clauses: string[] = [];
      const args: SQLInputValue[] = [];
      if (q) {
        clauses.push("(title LIKE ? ESCAPE '\\' OR summary LIKE ? ESCAPE '\\')");
        args.push(searchTerm(q), searchTerm(q));
      }
      if (category && category !== '전체') {
        clauses.push('category=?');
        args.push(category);
      }
      return paginate(
        'other_activities',
        clauses.length ? 'WHERE ' + clauses.join(' AND ') : '',
        args,
        'sort_order, slug',
        page,
        mapOtherActivity,
      );
    },
    activity(slug: string) {
      const row = db.prepare('SELECT * FROM other_activities WHERE slug=?').get(slug);
      return row ? mapOtherActivity(row) : null;
    },
  };
}
