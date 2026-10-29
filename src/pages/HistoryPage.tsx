import { useCallback } from 'react';
import type { RecordKind } from '../types/portfolio';
import { historyPages } from '../config/site';
import { portfolioData } from '../data/portfolio';
import { useResource } from '../hooks/useResource';
import { PageIntro } from '../components/ui/PageIntro';
import { AsyncContent } from '../components/ui/AsyncContent';
import { HistoryList } from '../components/portfolio/HistoryList';

export default function HistoryPage({ kind }: { kind: RecordKind }) {
  const config = historyPages[kind];
  const load = useCallback((signal: AbortSignal) => portfolioData.records(kind, signal), [kind]);
  const resource = useResource(load);
  return (
    <>
      <PageIntro {...config} />
      <section
        className="container record-section history-section section-border"
        aria-label={config.heading}
      >
        <div className="section-heading history-heading" data-reveal>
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
