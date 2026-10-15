import { lazy, Suspense, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { useResource } from '../hooks/useResource';
import { SiteLayout } from '../components/layout/SiteLayout';
import NotFoundPage from './NotFoundPage';
import { ContentPlaceholder } from '../components/ui/ContentPlaceholder';

const AdminPage = lazy(() => import('../admin/AdminPage'));

export default function AdminGateway() {
  const { pathname } = useLocation();
  const load = useCallback(
    async (signal: AbortSignal) => {
      const response = await fetch('/api/admin/entry?path=' + encodeURIComponent(pathname), {
        signal,
      });
      if (!response.ok) {
        throw new Error('페이지를 확인하지 못했습니다.');
      }
      return response.json() as Promise<{ isAdmin: boolean }>;
    },
    [pathname],
  );
  const resource = useResource(load);
  if (resource.loading) {
    return <ContentPlaceholder />;
  }
  if (resource.error) {
    return (
      <div className="container content-state" role="alert">
        <p>페이지를 확인하지 못했습니다.</p>
        <button className="button" onClick={resource.retry}>
          다시 시도
        </button>
      </div>
    );
  }
  return resource.data?.isAdmin ? (
    <Suspense fallback={<ContentPlaceholder />}>
      <AdminPage />
    </Suspense>
  ) : (
    <SiteLayout>
      <NotFoundPage />
    </SiteLayout>
  );
}
