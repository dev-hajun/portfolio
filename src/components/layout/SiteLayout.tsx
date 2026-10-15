import { Suspense, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { PageCta } from './PageCta';
import { ErrorBoundary } from './ErrorBoundary';
import { navigation, site } from '../../config/site';
import { PortfolioProvider } from '../../app/PortfolioProvider';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ContentPlaceholder } from '../ui/ContentPlaceholder';
import { PageTransition } from './PageTransition';

export function SiteLayout({ children }: { children?: ReactNode }) {
  const { pathname } = useLocation();
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const page = navigation.find(
      (item) => pathname === item.to || pathname.startsWith(item.to + '/'),
    );
    document.title = page ? `${page.label} · ${site.name}` : site.title;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  useScrollReveal(root, pathname);
  return (
    <PortfolioProvider>
      <div className="site-layout" ref={root}>
        <a className="skip-link" href="#main-content">
          본문으로 바로가기
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          <ErrorBoundary key={pathname}>
            <PageTransition key={pathname}>
              <Suspense fallback={<ContentPlaceholder />}>{children ?? <Outlet />}</Suspense>
            </PageTransition>
          </ErrorBoundary>
        </main>
        <PageCta />
        <Footer />
      </div>
    </PortfolioProvider>
  );
}
