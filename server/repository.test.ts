import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDatabase } from './database.ts';
import { readSeed, seedDatabase, seedIfEmpty } from './seed-content.ts';
import { createRepository } from './repository.ts';
import { serverConfig } from './config.ts';
import type { OtherActivity, Project, SeedContent } from '../shared/types.ts';

const source = readSeed(serverConfig.content);

function project(index: number): Project {
  return {
    slug: `fixture-${index}`,
    title: `프로젝트 ${index}`,
    summary: '검색 테스트',
    role: 'Full-stack',
    image: '',
    featuredOrder: null,
    period: '',
    stack: [],
    description: '본문',
    responsibilities: '역할',
  };
}

test('23개 프로젝트를 페이지당 6개로 나누고 범위 밖 페이지를 보정한다', () => {
  const db = createDatabase(':memory:');
  try {
    seedDatabase(db, {
      ...source,
      projects: [...source.projects, ...Array.from({ length: 20 }, (_, i) => project(i))],
    });
    const repo = createRepository(db);
    assert.equal(repo.projects('', 1).total, 23);
    assert.equal(repo.projects('', 1).items.length, 6);
    assert.equal(repo.projects('', 4).items.length, 5);
    assert.equal(repo.projects('', 999).page, 4);
    assert.equal(repo.projects('', 1).items[0].slug, 'con');
  } finally {
    db.close();
  }
});

test('검색어는 SQL이 아닌 데이터로 취급하며 %, _를 문자 그대로 검색한다', () => {
  const db = createDatabase(':memory:');
  try {
    seedDatabase(db, {
      ...source,
      projects: [...source.projects, { ...project(1), title: '100%_완료' }],
    });
    const repo = createRepository(db);
    assert.equal(repo.projects('Docker', 1).total, 1);
    assert.equal(repo.projects('%_', 1).total, 1);
    assert.equal(repo.projects("' OR 1=1 --", 1).total, 0);
    assert.equal(repo.projects('검색되지 않는 문구', 1).totalPages, 1);
    assert.equal(repo.project('없는-slug'), null);
    assert.equal(repo.project('cck-ide')?.responsibilities, source.projects[1].responsibilities);
  } finally {
    db.close();
  }
});

test('기타활동 검색·유형 필터와 상세 조회를 함께 적용한다', () => {
  const db = createDatabase(':memory:');
  const base: OtherActivity = {
    slug: 'study',
    title: 'React 스터디',
    summary: '프론트엔드 학습',
    category: '학습·스터디',
    period: '2026',
    role: '참여',
    content: '학습 기록',
    outcomes: '발표',
    sortOrder: 0,
  };
  try {
    seedDatabase(db, {
      ...source,
      otherActivities: [base, { ...base, slug: 'talk', title: '개발 발표', category: '기록·발표' }],
    });
    const repo = createRepository(db);
    assert.equal(repo.activities('', '전체', 1).total, 2);
    assert.equal(repo.activities('React', '학습·스터디', 1).total, 1);
    assert.equal(repo.activities('React', '커뮤니티', 1).total, 0);
    assert.equal(repo.activity('study')?.content, '학습 기록');
    assert.equal(repo.activity('없는-slug'), null);
  } finally {
    db.close();
  }
});

test('서버를 다시 시작해도 SQLite에서 수정한 콘텐츠를 덮어쓰지 않는다', () => {
  const directory = mkdtempSync(join(tmpdir(), 'hajun-portfolio-'));
  const path = join(directory, 'test.sqlite');
  let db = createDatabase(path);
  try {
    seedIfEmpty(db, serverConfig.content);
    db.prepare('UPDATE projects SET title=? WHERE slug=?').run('수정한 CON', 'con');
    db.close();
    db = createDatabase(path);
    seedIfEmpty(db, serverConfig.content);
    assert.equal(createRepository(db).project('con')?.title, '수정한 CON');
    assert.equal(createRepository(db).records('certifications').length, 0);
  } finally {
    db.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test('잘못된 시드 입력은 부분 저장하지 않고 전체 롤백한다', () => {
  const db = createDatabase(':memory:');
  try {
    const bad = {
      ...source,
      records: [{ ...source.records[0], kind: 'invalid-kind' }],
    } as unknown as SeedContent;
    assert.throws(() => seedDatabase(db, bad));
    assert.equal(createRepository(db).projects('', 1).total, 0);
    assert.equal(db.prepare("SELECT value FROM metadata WHERE key='seeded'").get(), undefined);
  } finally {
    db.close();
  }
});
