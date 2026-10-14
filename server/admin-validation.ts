import {
  recordKinds,
  type Project,
  type HistoryRecord,
  type OtherActivity,
  type RecordKind,
} from '../shared/types.ts';

export class AdminInputError extends Error {}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new AdminInputError('입력 형식을 확인하세요.');
  }
  return value as Record<string, unknown>;
}

function text(input: Record<string, unknown>, key: string, max = 500, required = false) {
  const value = input[key] ?? '';
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) {
    throw new AdminInputError(key + ' 항목을 확인하세요.');
  }
  return value.trim();
}

function slug(input: Record<string, unknown>) {
  const value = text(input, 'slug', 100, true);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
    throw new AdminInputError('주소는 영문 소문자, 숫자, 하이픈으로 입력하세요.');
  }
  return value;
}

function order(input: Record<string, unknown>) {
  const value = input.sortOrder;
  if (!Number.isInteger(value) || Number(value) < 0 || Number(value) > 1_000_000) {
    throw new AdminInputError('정렬 순서는 0 이상의 정수로 입력하세요.');
  }
  return Number(value);
}

export function validateProject(body: unknown): Omit<Project, 'featuredOrder'> {
  const input = object(body);
  const image = text(input, 'image', 2000);
  if (image && !/^\/(?:assets|uploads)\/[a-zA-Z0-9_./-]+$/.test(image)) {
    try {
      if (!['http:', 'https:'].includes(new URL(image).protocol)) {
        throw new Error();
      }
    } catch {
      throw new AdminInputError('이미지는 /assets/, /uploads/ 경로 또는 http(s) URL로 입력하세요.');
    }
  }
  const stack = input.stack;
  if (
    !Array.isArray(stack) ||
    stack.length > 40 ||
    stack.some((v) => typeof v !== 'string' || v.length > 80)
  ) {
    throw new AdminInputError('기술 스택을 확인하세요.');
  }
  return {
    slug: slug(input),
    title: text(input, 'title', 200, true),
    summary: text(input, 'summary', 1000),
    role: text(input, 'role', 500),
    image,
    period: text(input, 'period', 200),
    stack: stack.map((v) => String(v).trim()).filter(Boolean),
    description: text(input, 'description', 50_000),
    responsibilities: text(input, 'responsibilities', 30_000),
  };
}

export function validateRecord(body: unknown, kind: string, id: string): HistoryRecord {
  if (!recordKinds.includes(kind as RecordKind)) {
    throw new AdminInputError('기록 분류를 확인하세요.');
  }
  const input = object(body);
  return {
    id,
    kind: kind as RecordKind,
    title: text(input, 'title', 200, true),
    period: text(input, 'period', 200),
    description: text(input, 'description', 30_000),
    sortOrder: order(input),
  };
}

export function validateActivity(body: unknown): OtherActivity {
  const input = object(body);
  return {
    slug: slug(input),
    title: text(input, 'title', 200, true),
    summary: text(input, 'summary', 1000),
    period: text(input, 'period', 200),
    category: text(input, 'category', 100, true),
    role: text(input, 'role', 500),
    content: text(input, 'content', 50_000),
    outcomes: text(input, 'outcomes', 30_000),
    sortOrder: order(input),
  };
}
