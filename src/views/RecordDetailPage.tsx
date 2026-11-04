import type { HistoryRecord, DetailRecordKind } from '../types/portfolio';
import { historyPages, paths } from '../config/site';
import { DetailPage } from '../components/portfolio/DetailPage';
import { organizationFacts } from '../lib/organizations';

export default function RecordDetailPage({
  record,
}: {
  record: HistoryRecord & { kind: DetailRecordKind };
}) {
  const kind = record.kind;
  const education = kind === 'education';
  const config = historyPages[kind];
  return (
    <DetailPage
      eyebrow={config.eyebrow}
      title={record.title}
      description={record.description}
      facts={[
        { label: education ? '교육 기간' : '활동 기간', value: record.period },
        ...organizationFacts(record.organizations),
      ]}
      image={{ src: record.image ?? '', alt: `${record.title} 증빙 이미지`, format: 'a4' }}
      sections={[
        {
          title: education ? '교육 내용' : '활동 내용',
          content: record.content ?? '',
        },
      ]}
      back={{ to: paths[kind], label: `${config.title} 목록으로` }}
      officialLink={record.officialLink}
      retrospective={record.retrospective}
      pdf={record.pdf}
    />
  );
}
