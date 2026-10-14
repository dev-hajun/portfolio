import { Suspense, useEffect, type ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { PageCta } from './PageCta';
import { ErrorBoundary } from './ErrorBoundary';
import { navigation, site, ui } from '../../config/site';
import { PortfolioProvider } from '../../app/PortfolioProvider';

export function SiteLayout({ children }: { children?: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = navigation.find(
      (item) => pathname === item.to || pathname.startsWith(item.to + '/'),
    );
    document.title = page ? `${page.label} · ${site.name}` : site.title;
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <PortfolioProvider>
      <a className="skip-link" href="#main-content">
        본문으로 바로가기
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <Suspense
            fallback={
              <div className="container content-state" role="status">
                {ui.loading}
              </div>
            }
          >
            {children ?? <Outlet />}
          </Suspense>
        </ErrorBoundary>
      </main>
      <PageCta />
      <Footer />
    </PortfolioProvider>
  );
}
