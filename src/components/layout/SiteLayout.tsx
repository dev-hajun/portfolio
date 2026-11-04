'use client';

import { usePathname } from 'next/navigation';
import { useRef, type ReactNode } from 'react';
import { Header } from './Header';
import { PageCta } from './PageCta';
import { ErrorBoundary } from './ErrorBoundary';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { PageTransition } from './PageTransition';

export function SiteLayout({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  useScrollReveal(root, pathname);
  return (
    <div className="site-layout" ref={root}>
      <a className="skip-link" href="#main-content">
        본문으로 바로가기
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <PageTransition key={pathname}>{children}</PageTransition>
        </ErrorBoundary>
      </main>
      <PageCta />
      {footer}
    </div>
  );
}
