import type { OtherActivity } from '../types/portfolio';
import { paths, ui } from '../config/site';
import { DetailPage } from '../components/portfolio/DetailPage';
import { organizationFacts } from '../lib/organizations';

export default function ActivityDetailPage({ activity }: { activity: OtherActivity }) {
  return (
    <DetailPage
      eyebrow="기타활동 / 활동 기록"
      title={activity.title}
      description={activity.summary}
      facts={[
        { label: '활동 기간', value: activity.period },
        { label: '활동 유형', value: activity.category },
        { label: '담당 역할', value: activity.role },
        ...organizationFacts(activity.organizations),
      ]}
      sections={[{ title: '활동 내용', content: activity.content }]}
      retrospective={activity.retrospective}
      officialLink={activity.officialLink}
      pdf={activity.pdf}
      back={{ to: paths.other, label: ui.other.back }}
    />
  );
}
