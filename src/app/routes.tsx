import { lazy, Suspense } from 'react';
import type { RouteObject } from 'react-router-dom';
import { SiteLayout } from '../components/layout/SiteLayout';
import { paths } from '../config/site';

const HomePage = lazy(() => import('../pages/HomePage'));

const AboutPage = lazy(() => import('../pages/AboutPage'));

const HistoryPage = lazy(() => import('../pages/HistoryPage'));

const ProjectsPage = lazy(() => import('../pages/ProjectsPage'));

const ProjectDetailPage = lazy(() => import('../pages/ProjectDetailPage'));

const OtherActivitiesPage = lazy(() => import('../pages/OtherActivitiesPage'));

const ActivityDetailPage = lazy(() => import('../pages/ActivityDetailPage'));

const AdminGateway = lazy(() => import('../pages/AdminGateway'));

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.about, element: <AboutPage /> },
      { path: paths.education, element: <HistoryPage kind="education" /> },
      { path: paths.projects, element: <ProjectsPage /> },
      { path: `${paths.projects}/:slug`, element: <ProjectDetailPage /> },
      { path: paths.awards, element: <HistoryPage kind="awards" /> },
      { path: paths.certifications, element: <HistoryPage kind="certifications" /> },
      { path: paths.activities, element: <HistoryPage kind="activities" /> },
      { path: paths.other, element: <OtherActivitiesPage /> },
      { path: `${paths.other}/:slug`, element: <ActivityDetailPage /> },
    ],
  },
  {
    path: '*',
    element: (
      <Suspense
        fallback={
          <div className="container content-state" role="status">
            페이지를 불러오고 있습니다.
          </div>
        }
      >
        <AdminGateway />
      </Suspense>
    ),
  },
];
