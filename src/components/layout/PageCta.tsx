'use client';

import { usePathname } from 'next/navigation';
import { pageCtaRoutes, pageCtas, type PageCtaContent } from '../../config/pageCtas';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

export function PageCta() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const route = pageCtaRoutes.find((route) => {
    const pattern = route.path.split('/');
    const segments = pathname.split('/');
    return (
      pattern.length === segments.length &&
      pattern.every((part, index) =>
        part.startsWith(':') ? Boolean(segments[index]) : part === segments[index],
      )
    );
  });
  const cta: PageCtaContent = pageCtas[route?.key ?? 'notFound'];
  const content = (
    <>
      {cta.action.label}
      <Icon name="north-east" />
    </>
  );

  return (
    <section className="page-cta" aria-labelledby="page-cta-heading">
      <div className="container page-cta-inner" data-reveal>
        <h2 id="page-cta-heading">{cta.title}</h2>
        {cta.action.href !== undefined ? (
          <a
            className="button page-cta-button"
            href={cta.action.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content}
          </a>
        ) : (
          <Button className="page-cta-button" href={cta.action.to}>
            {content}
          </Button>
        )}
      </div>
    </section>
  );
}
