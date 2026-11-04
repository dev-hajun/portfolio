import type { RecordKind, DetailRecordKind } from '../types/portfolio';

export type SocialAction = { label: string; icon: string } & (
  { href: string; copyText?: never } | { copyText: string; href?: never }
);

export const paths = {
  home: '/',
  about: '/about',
  education: '/education',
  projects: '/projects',
  awards: '/awards',
  certifications: '/certifications',
  activities: '/activities',
  other: '/other-activities',
} as const;

export const projectPath = (slug: string) => `${paths.projects}/${encodeURIComponent(slug)}`;

export const activityPath = (slug: string) => `${paths.other}/${encodeURIComponent(slug)}`;
export const recordPath = (kind: DetailRecordKind, id: string) =>
  `${paths[kind]}/${encodeURIComponent(id)}`;

const menu = {
  education: { label: '교육현황', to: paths.education },
  projects: { label: '프로젝트', to: paths.projects },
  awards: { label: '수상이력', to: paths.awards },
  certifications: { label: '자격증', to: paths.certifications },
  activities: { label: '대외활동', to: paths.activities },
  other: { label: '기타활동', to: paths.other },
};

export const navigation = Object.values(menu);

export const site = {
  brand: 'dev.hajun',
  name: '정하준',
  englishName: 'Hajun Jeong',
  birthYear: '2011년',
  previousName: '정서준',
  title: '하준의 포트폴리오',
  email: 'contact@hajun.dev',
  copyright: '© 2026 Hajun Jeong. All rights reserved.',
  profileImage: '/assets/profile.jpg',
  resumeUrl: null as string | null,
  hero: {
    eyebrow: 'Portfolio',
    greeting: '안녕하세요! 저는',
    role: 'Full-stack Developer',
    suffix: '하준입니다.',
  },
  about: {
    eyebrow: 'ABOUT ME',
    title: '작은 제품이 세상을 바꾼다는\n믿음으로 개발합니다.',
    description:
      '풀스택 개발 경험과 팀 프로젝트, 제품 출품 및 대외활동을 통해 어떤 제품과 서비스를 만들지 고민하며 작은 변화를 만들어갑니다.',
    training: '코드잇 스프린트 Full-stack 16기',
    trainingDescription: '스프린터 · 고용노동부 K-디지털 트레이닝 훈련',
    trainingPeriod: '2026. 08. 04 - 2027. 02. 26',
  },
  footer: {
    thanks: 'Thanks a lot.',
    thanksUrl: paths.home,
    prompt: '새로운 질문이나 프로젝트에 대해\n이야기해 보세요.',
    groups: [
      { key: 'featured', title: '프로젝트 Top 3.', links: [] },
      { key: 'explore', title: '둘러보기', links: [menu.education, menu.activities, menu.other] },
      {
        key: 'career',
        title: '경력보기',
        links: [menu.projects, menu.awards, menu.certifications],
      },
    ],
    socials: [
      { label: 'GitHub · hajwin110118', icon: 'github', href: 'https://github.com/hajwin110118' },
      {
        label: 'Instagram',
        icon: 'instagram',
        href: 'https://instagram.com/dev.hajun',
      },
      { label: 'X', icon: 'x', href: 'https://x.com/dev_hajun' },
      { label: 'Discord', icon: 'discord', copyText: 'dev.hajun' },
    ] satisfies SocialAction[],
  },
};

export const historyPages: Record<
  RecordKind,
  { title: string; eyebrow: string; description: string; heading: string; empty: string }
> = {
  education: {
    title: '교육현황',
    eyebrow: 'EDUCATION',
    description: '배움의 과정과 교육 이력을 기록합니다.',
    heading: '교육 기록',
    empty: '등록된 교육 기록이 없습니다.',
  },
  awards: {
    title: '수상이력',
    eyebrow: 'AWARDS',
    description: '도전하며 쌓아 온 결과를 기록합니다.',
    heading: '수상 기록',
    empty: '등록된 수상 기록이 없습니다.',
  },
  certifications: {
    title: '자격증',
    eyebrow: 'CERTIFICATIONS',
    description: '취득한 자격과 인증을 한곳에 정리합니다.',
    heading: '자격증 기록',
    empty: '자격증 기록을 준비하고 있습니다.',
  },
  activities: {
    title: '대외활동',
    eyebrow: 'ACTIVITIES',
    description: '다양한 현장에서 참여하고 기여한 경험을 기록합니다.',
    heading: '참여 기록',
    empty: '등록된 대외활동 기록이 없습니다.',
  },
};

export const recordLinks = [
  { ...menu.education, description: '학습 과정과 교육 이력' },
  { ...menu.awards, description: '대회 참여와 수상 결과' },
  { ...menu.certifications, description: '취득한 자격과 인증' },
  { ...menu.activities, description: '공식 프로그램과 현장 참여' },
  { ...menu.other, description: '학습·스터디·발표 등의 경험' },
];

interface SkillGroup {
  title: string;
  icon: string;
  items: { name: string; image?: string }[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Development',
    icon: 'code',
    items: [
      { name: 'C++', image: '/assets/technologies/cpp.png' },
      { name: 'Node.js', image: '/assets/technologies/nodejs.svg' },
      { name: 'Python', image: '/assets/technologies/python.svg' },
      { name: 'Go', image: '/assets/technologies/go.svg' },
      { name: 'Swift', image: '/assets/technologies/swift.svg' },
    ],
  },
  {
    title: 'Infrastructure',
    icon: 'work-outline',
    items: [
      { name: 'AWS', image: '/assets/technologies/aws.svg' },
      { name: 'Google Cloud', image: '/assets/technologies/google-cloud.ico' },
      { name: 'Docker', image: '/assets/technologies/docker.svg' },
      { name: 'Firebase', image: '/assets/technologies/firebase.svg' },
      { name: 'Git', image: '/assets/technologies/git.svg' },
    ],
  },
  {
    title: 'Security',
    icon: 'lock',
    items: [{ name: 'Cryptography · Reversing' }, { name: 'Binary analysis · Write-up' }],
  },
];

export const ui = {
  explore: '프로젝트 살펴보기',
  selected: '현재 진행중인 주요 프로젝트 Top 3',
  recent: '최근 교육, 활동, 수상 현황',
  allHistory: '전체 이력 보기',
  projects: {
    title: '프로젝트',
    eyebrow: 'PROJECTS',
    description: '만들어 온 프로젝트를 한곳에 모았습니다.',
    heading: '전체 프로젝트',
    search: '프로젝트 검색',
    empty: '검색 조건에 맞는 프로젝트가 없습니다.',
    back: '프로젝트 목록으로',
  },
  other: {
    title: '기타활동',
    eyebrow: 'OTHER ACTIVITIES',
    description: '프로젝트 밖에서 쌓는 다양한 경험을 기록합니다.',
    heading: '활동 기록',
    search: '활동 검색',
    empty: '아직 등록된 활동이 없습니다.',
    noResults: '검색 조건에 맞는 활동이 없습니다.',
    back: '기타활동 목록으로',
    categories: ['전체', '학습·스터디', '기록·발표', '커뮤니티', '기타'],
  },
  error: '내용을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.',
  retry: '다시 시도',
};

export const recentGroups = [
  { key: 'education', eyebrow: 'Education', title: '최근 교육 현황' },
  { key: 'activities', eyebrow: 'Extracurricular Activities', title: '최근 대외 활동' },
  { key: 'awards', eyebrow: 'Awards', title: '최근 수상 현황' },
] as const;
