import type {
  HistoryRecord,
  OtherActivity,
  Project,
  ProjectSummary,
  RecordKind,
} from '../shared/types.ts';

export type Row = Record<string, unknown>;

const stringValue = (row: Row, key: string) => String(row[key] ?? '');

export function mapProjectSummary(row: Row): ProjectSummary {
  return {
    slug: stringValue(row, 'slug'),
    title: stringValue(row, 'title'),
    summary: stringValue(row, 'summary'),
    role: stringValue(row, 'role'),
    image: stringValue(row, 'image'),
    featuredOrder: row.featured_order == null ? null : Number(row.featured_order),
  };
}

export function mapProject(row: Row): Project {
  return {
    ...mapProjectSummary(row),
    period: stringValue(row, 'period'),
    stack: JSON.parse(stringValue(row, 'stack')),
    description: stringValue(row, 'description'),
    responsibilities: stringValue(row, 'responsibilities'),
  };
}

export function mapHistoryRecord(row: Row): HistoryRecord {
  return {
    id: stringValue(row, 'id'),
    kind: stringValue(row, 'kind') as RecordKind,
    title: stringValue(row, 'title'),
    period: stringValue(row, 'period'),
    description: stringValue(row, 'description'),
    sortOrder: Number(row.sort_order),
  };
}

export function mapOtherActivity(row: Row): OtherActivity {
  return {
    slug: stringValue(row, 'slug'),
    title: stringValue(row, 'title'),
    summary: stringValue(row, 'summary'),
    period: stringValue(row, 'period'),
    category: stringValue(row, 'category'),
    role: stringValue(row, 'role'),
    content: stringValue(row, 'content'),
    outcomes: stringValue(row, 'outcomes'),
    sortOrder: Number(row.sort_order),
  };
}
