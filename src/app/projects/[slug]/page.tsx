import { notFound } from 'next/navigation';
import items from '../../../../content/project.json';
import ProjectDetailPage from '../../../views/ProjectDetailPage';
import { portfolioData } from '../../../data/portfolio';
import { pageMetadata } from '../../../lib/metadata';

export const dynamicParams = false;
export function generateStaticParams() {
  return items.map((item) => ({ slug: item.slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = items.find((entry) => entry.slug === slug);
  return item
    ? pageMetadata(item.title || 'project', '/projects/' + slug, item.summary || undefined)
    : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!items.some((item) => item.slug === slug)) notFound();
  return <ProjectDetailPage project={portfolioData.project(slug)} />;
}
