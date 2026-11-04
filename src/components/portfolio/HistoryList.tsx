import Link from 'next/link';
import type { HistoryRecord } from '../../types/portfolio';
import { recordPath } from '../../config/site';
import { Icon } from '../ui/Icon';
import { DocumentActions } from './DocumentActions';
import { documentUrl } from '../../data/documents';
import { hasText } from '../../lib/content';

export function HistoryList({
  records,
  compact = false,
}: {
  records: HistoryRecord[];
  compact?: boolean;
}) {
  return (
    <ol className={`history-list ${compact ? 'history-list--compact' : ''}`}>
      {records.map((record, index) => {
        const href =
          record.kind === 'education' || record.kind === 'activities'
            ? recordPath(record.kind, record.id)
            : null;
        const period = record.period;
        const hasPeriod = hasText(period);
        const hasDocument = !compact && Boolean(documentUrl(record.pdf));
        const rowClass = `history-row${hasPeriod ? '' : ' history-row--undated'}`;
        return (
          <li key={record.id} data-reveal data-reveal-order={index % 4}>
            <div className={rowClass}>
              {hasPeriod && (
                <p className="history-period">
                  {period
                    .split(/\r?\n/)
                    .filter(hasText)
                    .map((line, lineIndex) => (
                      <span className="history-period-line" key={lineIndex}>
                        {line}
                      </span>
                    ))}
                </p>
              )}
              <div
                className={`history-content${hasDocument || href ? ' history-content--actions' : ''}`}
              >
                {href ? (
                  <Link className="history-description history-description--linked" href={href}>
                    <HistoryDescription record={record} />
                  </Link>
                ) : (
                  <div className="history-description">
                    <HistoryDescription record={record} />
                  </div>
                )}
                {(hasDocument || href) && (
                  <div className="history-record-actions">
                    {hasDocument && (
                      <DocumentActions
                        pdf={record.pdf}
                        title={record.title}
                        className={
                          record.kind === 'education' ? 'document-actions--compact' : undefined
                        }
                      />
                    )}
                    {href && (
                      <Link
                        href={href}
                        className="history-detail-link"
                        aria-label={`${record.title ?? '기록'} 상세 보기`}
                      >
                        <Icon name="arrow-forward" />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function HistoryDescription({ record }: { record: HistoryRecord }) {
  return (
    <>
      {hasText(record.title) && <h3>{record.title}</h3>}
      {hasText(record.description) && <p>{record.description}</p>}
    </>
  );
}
