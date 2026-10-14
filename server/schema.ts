export const databaseSchema = `
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS metadata (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS projects (
    slug TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    role TEXT NOT NULL,
    period TEXT NOT NULL DEFAULT '',
    stack TEXT NOT NULL DEFAULT '[]',
    description TEXT NOT NULL DEFAULT '',
    responsibilities TEXT NOT NULL DEFAULT '',
    image TEXT NOT NULL DEFAULT '',
    featured_order INTEGER
  );

  CREATE TABLE IF NOT EXISTS records (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL CHECK (
      kind IN ('education', 'awards', 'certifications', 'activities')
    ),
    period TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE INDEX IF NOT EXISTS records_kind_order
    ON records(kind, sort_order, id);

  CREATE TABLE IF NOT EXISTS other_activities (
    slug TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    summary TEXT NOT NULL DEFAULT '',
    period TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT '기타',
    role TEXT NOT NULL DEFAULT '',
    content TEXT NOT NULL DEFAULT '',
    outcomes TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE INDEX IF NOT EXISTS activities_category_order
    ON other_activities(category, sort_order, slug);

  CREATE TABLE IF NOT EXISTS home_selection (
    kind TEXT PRIMARY KEY CHECK (kind IN ('education', 'activities', 'awards')),
    record_id TEXT REFERENCES records(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS admin_sessions (
    token_hash TEXT PRIMARY KEY,
    username TEXT NOT NULL,
    csrf_token TEXT NOT NULL,
    expires_at INTEGER NOT NULL
  );
`;
