import { paths, site } from './site';

type CtaAction =
  { label: string; to: string; href?: never } | { label: string; href: string; to?: never };

export interface PageCtaContent {
  title: string;
  action: CtaAction;
}

const instagram =
  site.footer.socials.find((link) => link.icon === 'instagram')?.href ?? `mailto:${site.email}`;

export const pageCtas = {
  home: {
    title: '작은 아이디어를,\n실제 제품으로 만듭니다.',
    action: { label: '프로젝트 살펴보기', to: paths.projects },
  },
  about: {
    title: '기획부터 개발까지,\n함께 이야기해 볼까요?',
    action: { label: 'Instagram으로 이야기하기', href: instagram },
  },
  education: {
    title: '배운 것들이\n제품이 되는 과정을 살펴보세요.',
    action: { label: '프로젝트 보러가기', to: paths.projects },
  },
  projects: {
    title: '다음 프로젝트는,\n함께 만들어볼까요?',
    action: { label: 'Instagram으로 연락하기', href: instagram },
  },
  projectDetail: {
    title: '다른 프로젝트에는\n어떤 고민을 담았을까요?',
    action: { label: '다른 프로젝트 보기', to: paths.projects },
  },
  educationDetail: {
    title: '배움의 과정들을,\n차곡차곡 기록합니다.',
    action: { label: '다른 교육 기록 보기', to: paths.education },
  },
  certificationDetail: {
    title: '배우고 증명한 것들을,\n한곳에 정리합니다.',
    action: { label: '다른 자격증 보기', to: paths.certifications },
  },
  awards: {
    title: '도전하며 쌓은 경험을,\n프로젝트에 담았습니다.',
    action: { label: '프로젝트 살펴보기', to: paths.projects },
  },
  certifications: {
    title: '배움에서 멈추지 않고,\n직접 만들고 있습니다.',
    action: { label: '프로젝트 살펴보기', to: paths.projects },
  },
  activities: {
    title: '함께한 경험은,\n새로운 시도로 이어집니다.',
    action: { label: '기타활동 살펴보기', to: paths.other },
  },
  other: {
    title: '기록 밖의 이야기도\n함께 나누고 싶습니다.',
    action: { label: 'Instagram으로 이야기하기', href: instagram },
  },
  activityDetail: {
    title: '작은 경험들을,\n차곡차곡 기록합니다.',
    action: { label: '다른 활동 보기', to: paths.other },
  },
  notFound: {
    title: '다시 첫 페이지에서,\n이야기를 이어가 볼까요?',
    action: { label: '홈으로 돌아가기', to: paths.home },
  },
} satisfies Record<string, PageCtaContent>;

export const pageCtaRoutes: { path: string; key: keyof typeof pageCtas }[] = [
  { path: paths.home, key: 'home' },
  { path: paths.about, key: 'about' },
  { path: paths.education, key: 'education' },
  { path: `${paths.education}/:id`, key: 'educationDetail' },
  { path: paths.projects, key: 'projects' },
  { path: `${paths.projects}/:slug`, key: 'projectDetail' },
  { path: paths.awards, key: 'awards' },
  { path: paths.certifications, key: 'certifications' },
  { path: `${paths.certifications}/:id`, key: 'certificationDetail' },
  { path: paths.activities, key: 'activities' },
  { path: paths.other, key: 'other' },
  { path: `${paths.other}/:slug`, key: 'activityDetail' },
];
