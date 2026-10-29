export const recordKinds = ['education', 'awards', 'certifications', 'activities'] as const;
export type RecordKind = (typeof recordKinds)[number];
export type DocumentRecordKind = 'education' | 'certifications';
export type RecentKind = 'education' | 'activities' | 'awards';

export interface HistoryRecord {
  id: string;
  kind: RecordKind;
  period: string;
  title: string;
  description: string;
  sortOrder: number;
  image?: string;
  content?: string;
}

export interface ProjectSummary {
  slug: string;
  title: string;
  summary: string;
  role: string;
  image: string;
  featuredOrder: number | null;
}

export interface Project extends ProjectSummary {
  period: string;
  stack: string[];
  description: string;
  responsibilities: string;
}

export interface OtherActivity {
  slug: string;
  title: string;
  summary: string;
  period: string;
  category: string;
  role: string;
  content: string;
  outcomes: string;
  sortOrder: number;
}

export interface PageResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface HomeData {
  projects: Project[];
  education: HistoryRecord[];
  awards: HistoryRecord[];
  activities: HistoryRecord[];
}

export interface PortfolioContent {
  projects: Project[];
  records: HistoryRecord[];
  otherActivities: OtherActivity[];
  home?: { recent?: Partial<Record<RecentKind, string | null>> };
}
