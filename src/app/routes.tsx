import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';
import { SiteLayout } from '../components/layout/SiteLayout';
import { paths } from '../config/site';

const HomePage = lazy(() => import('../pages/HomePage'));

const AboutPage = lazy(() => import('../pages/AboutPage'));

const HistoryPage = lazy(() => import('../pages/HistoryPage'));
const RecordDetailPage = lazy(() => import('../pages/RecordDetailPage'));

const ProjectsPage = lazy(() => import('../pages/ProjectsPage'));

const ProjectDetailPage = lazy(() => import('../pages/ProjectDetailPage'));

const OtherActivitiesPage = lazy(() => import('../pages/OtherActivitiesPage'));

const ActivityDetailPage = lazy(() => import('../pages/ActivityDetailPage'));

const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.about, element: <AboutPage /> },
      { path: paths.education, element: <HistoryPage kind="education" /> },
      { path: `${paths.education}/:id`, element: <RecordDetailPage kind="education" /> },
      { path: paths.projects, element: <ProjectsPage /> },
      { path: `${paths.projects}/:slug`, element: <ProjectDetailPage /> },
      { path: paths.awards, element: <HistoryPage kind="awards" /> },
      { path: paths.certifications, element: <HistoryPage kind="certifications" /> },
      { path: `${paths.certifications}/:id`, element: <RecordDetailPage kind="certifications" /> },
      { path: paths.activities, element: <HistoryPage kind="activities" /> },
      { path: paths.other, element: <OtherActivitiesPage /> },
      { path: `${paths.other}/:slug`, element: <ActivityDetailPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
