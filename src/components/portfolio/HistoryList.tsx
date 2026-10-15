import type { HistoryRecord } from '../../../shared/types';

export function HistoryList({
  records,
  compact = false,
}: {
  records: HistoryRecord[];
  compact?: boolean;
}) {
  return (
    <ol className={`history-list ${compact ? 'history-list--compact' : ''}`}>
      {records.map((record, index) => (
        <li className="history-row" key={record.id} data-reveal data-reveal-order={index % 4}>
          <p className="history-period">{record.period || '—'}</p>
          <div className="history-description">
            <h3>{record.title}</h3>
            <p>{record.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
