import type { AdminContent, HistoryRecord, OtherActivity, Project } from '../../shared/types';
import { historyPages, ui } from '../config/site';

export type EntityKey =
  'projects' | 'education' | 'awards' | 'certifications' | 'activities' | 'otherActivities';

export type AdminItem = Project | HistoryRecord | OtherActivity;

export interface Field {
  name: string;
  label: string;
  type?: 'textarea' | 'number' | 'select' | 'image' | 'tags';
  required?: boolean;
  placeholder?: string;
  options?: string[];
  max?: number;
}

const recordFields: Field[] = [
  { name: 'title', label: '기록명', required: true, max: 200 },
  {
    name: 'period',
    label: '기간 / 취득일',
    type: 'textarea',
    placeholder: '2026. 08. 04 - 2027. 02. 26',
    max: 200,
  },
  { name: 'description', label: '설명 / 기관 / 상태', type: 'textarea', max: 30000 },
  { name: 'sortOrder', label: '정렬 순서', type: 'number' },
];

export const entityConfig: Record<
  EntityKey,
  { label: string; fields: Field[]; description: string }
> = {
  projects: {
    label: '프로젝트',
    description: '목록과 상세 페이지의 프로젝트 정보를 관리합니다.',
    fields: [
      { name: 'title', label: '프로젝트명', required: true, max: 200 },
      {
        name: 'slug',
        label: '상세 페이지 주소',
        required: true,
        placeholder: 'cck-docker',
        max: 100,
      },
      { name: 'summary', label: '한 줄 설명', type: 'textarea', max: 1000 },
      { name: 'role', label: 'R&R / 담당 역할', max: 500 },
      { name: 'period', label: '진행 기간', max: 200 },
      { name: 'stack', label: '기술 스택', type: 'tags', placeholder: 'React, TypeScript, Docker' },
      {
        name: 'image',
        label: '대표 이미지',
        type: 'image',
        placeholder: '/assets/con.png',
        max: 2000,
      },
      { name: 'description', label: '프로젝트 상세 설명', type: 'textarea', max: 50000 },
      { name: 'responsibilities', label: '담당 역할 및 기여 내용', type: 'textarea', max: 30000 },
    ],
  },
  education: {
    label: historyPages.education.title,
    description: '교육 과정, 기간과 수료 상태를 관리합니다.',
    fields: recordFields,
  },
  awards: {
    label: historyPages.awards.title,
    description: '수상명, 수상일과 주최 기관을 관리합니다.',
    fields: recordFields,
  },
  certifications: {
    label: historyPages.certifications.title,
    description: '자격증명, 취득일, 발급기관과 유효기간을 관리합니다.',
    fields: recordFields,
  },
  activities: {
    label: historyPages.activities.title,
    description: '대외활동명, 참여 기간과 활동 내용을 관리합니다.',
    fields: recordFields,
  },
  otherActivities: {
    label: '기타활동',
    description: '활동 목록과 상세 페이지의 내용을 관리합니다.',
    fields: [
      { name: 'title', label: '활동명', required: true, max: 200 },
      {
        name: 'slug',
        label: '상세 페이지 주소',
        required: true,
        placeholder: 'react-study',
        max: 100,
      },
      { name: 'summary', label: '한 줄 설명', type: 'textarea', max: 1000 },
      { name: 'period', label: '활동 기간', max: 200 },
      {
        name: 'category',
        label: '활동 유형',
        type: 'select',
        options: ui.other.categories.filter((v) => v !== '전체'),
        required: true,
      },
      { name: 'role', label: '담당 역할', max: 500 },
      { name: 'content', label: '활동 내용', type: 'textarea', max: 50000 },
      { name: 'outcomes', label: '배운 점과 결과', type: 'textarea', max: 30000 },
      { name: 'sortOrder', label: '정렬 순서', type: 'number' },
    ],
  },
};

export const entityKeys = Object.keys(entityConfig) as EntityKey[];

export function itemsFor(content: AdminContent, key: EntityKey): AdminItem[] {
  return key === 'projects'
    ? content.projects
    : key === 'otherActivities'
      ? content.otherActivities
      : content.records.filter((r) => r.kind === key);
}

export const itemId = (item: AdminItem) => ('slug' in item ? item.slug : item.id);
