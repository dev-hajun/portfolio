import { Link } from 'react-router-dom';
import type { HistoryRecord } from '../../types/portfolio';
import { recordPath } from '../../config/site';
import { Icon } from '../ui/Icon';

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
          record.kind === 'education' || record.kind === 'certifications'
            ? recordPath(record.kind, record.id)
            : null;
        const content = (
          <>
            <p className="history-period">
              {(record.period || '—').split(/\r?\n/).map((line, lineIndex) => (
                <span className="history-period-line" key={lineIndex}>
                  {line}
                </span>
              ))}
            </p>
            <div className="history-description">
              <div className="history-record-title">
                <h3>{record.title}</h3>
                {href && <Icon name="arrow-forward" />}
              </div>
              <p>{record.description}</p>
            </div>
          </>
        );
        return (
          <li key={record.id} data-reveal data-reveal-order={index % 4}>
            {href ? (
              <Link className="history-row history-row--linked" to={href}>
                {content}
              </Link>
            ) : (
              <div className="history-row">{content}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
