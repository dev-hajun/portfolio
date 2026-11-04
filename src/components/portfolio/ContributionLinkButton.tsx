'use client';

import { useState } from 'react';
import type { ContributionLink } from '../../types/portfolio';
import { hasText } from '../../lib/content';
import { sourceLink } from '../../lib/source-links';
import { Icon } from '../ui/Icon';

export function ContributionLinkButton({ link }: { link?: ContributionLink | null }) {
  const [failedIcon, setFailedIcon] = useState<string | null>(null);
  const resource = sourceLink(link?.url);
  if (!resource) return null;

  return (
    <a
      className="button button--outline contribution-link"
      href={resource.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{hasText(link?.title) ? link.title : resource.title}</span>
      {resource.icon && failedIcon !== resource.icon ? (
        <img
          className={`contribution-service-icon${resource.title === 'GitHub' ? ' contribution-service-icon--github' : ''}`}
          src={resource.icon}
          width={20}
          height={20}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setFailedIcon(resource.icon ?? null)}
        />
      ) : (
        <Icon name="north-east" />
      )}
    </a>
  );
}
