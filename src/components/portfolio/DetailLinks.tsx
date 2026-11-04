import type { ReactNode } from 'react';
import type { OfficialLink, Retrospective } from '../../types/portfolio';
import { hasText } from '../../lib/content';
import { Icon } from '../ui/Icon';

export function DetailLinks({
  officialLink,
  retrospective,
  children,
}: {
  officialLink?: OfficialLink | null;
  retrospective?: Retrospective | null;
  children?: ReactNode;
}) {
  const officialUrl = officialLink?.url;
  const officialLabel = officialLink?.label;
  const retrospectiveUrl = retrospective?.url?.trim();
  const showOfficial = hasText(officialUrl) && hasText(officialLabel);
  const showRetrospective = hasText(retrospectiveUrl);
  if (!showOfficial && !showRetrospective && !children) return null;

  return (
    <div className="detail-actions">
      {showOfficial && (
        <a
          className="button button--outline"
          href={officialUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {officialLabel}
          <Icon name="north-east" />
        </a>
      )}
      {children}
      {showRetrospective && (
        <a className="button" href={retrospectiveUrl} target="_blank" rel="noopener noreferrer">
          개인 회고
          <Icon name="north-east" />
        </a>
      )}
    </div>
  );
}
