import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import type { DocumentRecordKind } from '../types/portfolio';
import { portfolioData } from '../data/portfolio';
import { useResource } from '../hooks/useResource';
import { historyPages, paths } from '../config/site';
import { AsyncContent } from '../components/ui/AsyncContent';
import { DetailPage } from '../components/portfolio/DetailPage';

export default function RecordDetailPage({ kind }: { kind: DocumentRecordKind }) {
  const { id = '' } = useParams();
  const load = useCallback(
    (signal: AbortSignal) => portfolioData.record(kind, id, signal),
    [kind, id],
  );
  const resource = useResource(load);
  const education = kind === 'education';
  const config = historyPages[kind];

  return (
    <AsyncContent resource={resource}>
      {(record) => (
        <DetailPage
          eyebrow={config.eyebrow}
          title={record.title}
          description={record.description}
          facts={[{ label: education ? '교육 기간' : '취득일 / 유효기간', value: record.period }]}
          image={{ src: record.image ?? '', alt: `${record.title} 증빙 이미지`, format: 'a4' }}
          sections={[
            { title: education ? '교육 상세' : '자격증 상세', content: record.content ?? '' },
          ]}
          back={{ to: paths[kind], label: `${config.title} 목록으로` }}
        />
      )}
    </AsyncContent>
  );
}
