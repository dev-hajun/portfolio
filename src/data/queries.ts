import type {
  DocumentRecordKind,
  HomeData,
  PageResult,
  PortfolioContent,
  ProjectSummary,
  RecentKind,
  RecordKind,
} from '../types/portfolio.ts';
import { sortRecordsByDate, usesRecordDate } from './record-order.ts';

export class ContentNotFoundError extends Error {
  constructor() {
    super('요청하신 내용을 찾을 수 없습니다.');
    this.name = 'ContentNotFoundError';
  }
}

export function createPortfolioData(content: PortfolioContent, pageSize = 6) {
  if (!Number.isSafeInteger(pageSize) || pageSize < 1) throw new Error('잘못된 페이지 크기입니다.');

  const projects = [...content.projects].sort(
    (a, b) =>
      Number(a.featuredOrder == null) - Number(b.featuredOrder == null) ||
      (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0) ||
      a.slug.localeCompare(b.slug),
  );
  const activities = [...content.otherActivities].sort(
    (a, b) => a.sortOrder - b.sortOrder || a.slug.localeCompare(b.slug),
  );

  function records(kind: RecordKind) {
    const items = content.records.filter((record) => record.kind === kind);
    return usesRecordDate(kind)
      ? sortRecordsByDate(items)
      : items.sort((a, b) => a.sortOrder - b.sortOrder || a.id.localeCompare(b.id));
  }

  function recent(kind: RecentKind) {
    const id = content.home?.recent?.[kind];
    if (id === null) return [];
    const items = records(kind);
    return id === undefined ? items.slice(0, 1) : items.filter((record) => record.id === id);
  }

  function paginate<T>(items: T[], requestedPage: number): PageResult<T> {
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(
      totalPages,
      Number.isSafeInteger(requestedPage) ? Math.max(1, requestedPage) : 1,
    );
    return {
      items: items.slice((page - 1) * pageSize, page * pageSize),
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  const matches = (query: string, title: string, description: string) => {
    const term = query.toLocaleLowerCase();
    return (
      title.toLocaleLowerCase().includes(term) || description.toLocaleLowerCase().includes(term)
    );
  };
  const required = <T>(value: T | undefined): T => {
    if (!value) throw new ContentNotFoundError();
    return value;
  };
  async function read<T>(select: () => T, signal?: AbortSignal): Promise<T> {
    signal?.throwIfAborted();
    return select();
  }

  return {
    home: (signal?: AbortSignal) =>
      read<HomeData>(
        () => ({
          projects: projects.filter((project) => project.featuredOrder != null).slice(0, 3),
          education: recent('education'),
          awards: recent('awards'),
          activities: recent('activities'),
        }),
        signal,
      ),
    records: (kind: RecordKind, signal?: AbortSignal) => read(() => records(kind), signal),
    record: (kind: DocumentRecordKind, id: string, signal?: AbortSignal) =>
      read(
        () => required(content.records.find((record) => record.kind === kind && record.id === id)),
        signal,
      ),
    projects: (query: string, page: number, signal?: AbortSignal) =>
      read(
        () =>
          paginate<ProjectSummary>(
            projects.filter((project) => matches(query, project.title, project.summary)),
            page,
          ),
        signal,
      ),
    project: (slug: string, signal?: AbortSignal) =>
      read(() => required(projects.find((project) => project.slug === slug)), signal),
    activities: (query: string, category: string, page: number, signal?: AbortSignal) =>
      read(
        () =>
          paginate(
            activities.filter(
              (activity) =>
                (!category || category === '전체' || activity.category === category) &&
                matches(query, activity.title, activity.summary),
            ),
            page,
          ),
        signal,
      ),
    activity: (slug: string, signal?: AbortSignal) =>
      read(() => required(activities.find((activity) => activity.slug === slug)), signal),
  };
}
