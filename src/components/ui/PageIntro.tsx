import type { ReactNode } from 'react';
import { hasText } from '../../lib/content';

export function PageIntro({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string | null;
  title?: string | null;
  description?: string | null;
  actions?: ReactNode;
}) {
  return (
    <header className="page-intro container" data-reveal>
      {hasText(eyebrow) && <p className="eyebrow">{eyebrow}</p>}
      {hasText(title) && <h1>{title}</h1>}
      {hasText(description) && <p className="page-description">{description}</p>}
      {actions}
    </header>
  );
}
