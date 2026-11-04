import type { RecordKind } from '../types/portfolio';
import { historyPages } from '../config/site';
import { portfolioData } from '../data/portfolio';
import { PageIntro } from '../components/ui/PageIntro';
import { HistoryList } from '../components/portfolio/HistoryList';

export default function HistoryPage({ kind }: { kind: RecordKind }) {
  const config = historyPages[kind];
  const records = portfolioData.records(kind);
  return (
    <>
      <PageIntro {...config} />
      <section
        className="container record-section history-section section-border"
        aria-label={config.heading}
      >
        <div className="section-heading history-heading" data-reveal>
          <h2>{config.heading}</h2>
          {records.length ? <span className="record-count">{records.length}개 기록</span> : null}
        </div>
        {records.length ? (
          <HistoryList records={records} />
        ) : (
          <p className="empty-state">{config.empty}</p>
        )}
      </section>
    </>
  );
}
