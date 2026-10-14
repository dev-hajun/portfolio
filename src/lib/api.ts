import type {
  HomeData,
  HistoryRecord,
  RecordKind,
  PageResult,
  Project,
  ProjectSummary,
  OtherActivity,
} from '../../shared/types';

const base = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${base}/api${path}`, {
    signal,
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new ApiError(response.status, '요청을 처리하지 못했습니다.');
  }
  return response.json() as Promise<T>;
}

export function queryString(values: Record<string, string | number>) {
  return new URLSearchParams(Object.entries(values).map(([k, v]) => [k, String(v)])).toString();
}

export const api = {
  home: (signal?: AbortSignal) => get<HomeData>('/home', signal),
  records: (kind: RecordKind, signal?: AbortSignal) =>
    get<HistoryRecord[]>(`/records/${kind}`, signal),
  projects: (query: string, page: number, signal?: AbortSignal) =>
    get<PageResult<ProjectSummary>>(`/projects?${queryString({ q: query, page })}`, signal),
  project: (slug: string, signal?: AbortSignal) =>
    get<Project>(`/projects/${encodeURIComponent(slug)}`, signal),
  activities: (query: string, category: string, page: number, signal?: AbortSignal) =>
    get<PageResult<OtherActivity>>(
      `/other-activities?${queryString({ q: query, category, page })}`,
      signal,
    ),
  activity: (slug: string, signal?: AbortSignal) =>
    get<OtherActivity>(`/other-activities/${encodeURIComponent(slug)}`, signal),
};
