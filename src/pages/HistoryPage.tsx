import { useCallback } from 'react';
import type { RecordKind } from '../../shared/types';
import { historyPages } from '../config/site';
import { api } from '../lib/api';
import { useResource } from '../hooks/useResource';
import { PageIntro } from '../components/ui/PageIntro';
import { AsyncContent } from '../components/ui/AsyncContent';
import { HistoryList } from '../components/portfolio/HistoryList';

export default function HistoryPage({ kind }: { kind: RecordKind }) {
  const config = historyPages[kind];
  const load = useCallback((signal: AbortSignal) => api.records(kind, signal), [kind]);
  const resource = useResource(load);
  return (
    <>
      <PageIntro {...config} />
      <section className="container record-section section-border">
        <div className="section-heading" data-reveal>
          <h2>{config.heading}</h2>
          {resource.data?.length ? (
            <span className="record-count">{resource.data.length}개 기록</span>
          ) : null}
        </div>
        <AsyncContent resource={resource}>
          {(records) =>
            records.length ? (
              <HistoryList records={records} />
            ) : (
              <p className="empty-state">{config.empty}</p>
            )
          }
        </AsyncContent>
      </section>
    </>
  );
}
