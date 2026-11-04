export const recordKinds = ['education', 'awards', 'certifications', 'activities'] as const;
export type RecordKind = (typeof recordKinds)[number];
export type DetailRecordKind = 'education' | 'activities';
export type RecentKind = 'education' | 'activities' | 'awards';

export interface OfficialLink {
  label?: string | null;
  url?: string | null;
}

export interface Retrospective {
  content?: string | null;
  url?: string | null;
}

export interface Organizations {
  host?: (string | null)[] | null;
  organizer?: (string | null)[] | null;
  sponsors?: (string | null)[] | null;
  supporters?: (string | null)[] | null;
}

export interface HistoryEntry {
  id: string;
  period?: string | null;
  title?: string | null;
  description?: string | null;
  sortOrder: number;
  image?: string | null;
  content?: string | null;
  organizations?: Organizations | null;
  officialLink?: OfficialLink | null;
  retrospective?: Retrospective | null;
  pdf?: string | null;
}

export interface HistoryRecord extends HistoryEntry {
  kind: RecordKind;
}

export interface ProjectSummary {
  slug: string;
  title?: string | null;
  summary?: string | null;
  role?: string | null;
  image?: string | null;
  featuredOrder: number | null;
}

export interface ContributionLink {
  title?: string | null;
  url?: string | null;
}

export interface ContributionItem {
  title?: string | null;
  description?: string | null;
  link?: ContributionLink | null;
}

export interface ProjectContribution {
  title?: string | null;
  description?: string | null;
  items?: (ContributionItem | null)[] | null;
}

export interface Project extends ProjectSummary {
  period?: string | null;
  stack?: (string | null)[] | null;
  description?: string | null;
  contributions?: (ProjectContribution | null)[] | null;
  officialLink?: OfficialLink | null;
  retrospective?: Retrospective | null;
}

export interface OtherActivity {
  slug: string;
  title?: string | null;
  summary?: string | null;
  period?: string | null;
  category?: string | null;
  role?: string | null;
  content?: string | null;
  outcomes?: string | null;
  sortOrder: number;
  organizations?: Organizations | null;
  officialLink?: OfficialLink | null;
  retrospective?: Retrospective | null;
  pdf?: string | null;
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
  education: HistoryEntry[];
  projects: Project[];
  awards: HistoryEntry[];
  certifications: HistoryEntry[];
  activities: HistoryEntry[];
  otherActivities: OtherActivity[];
  home?: { recent?: Partial<Record<RecentKind, string | null>> };
}
