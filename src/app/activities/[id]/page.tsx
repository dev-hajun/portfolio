import { notFound } from 'next/navigation';
import records from '../../../../content/activity.json';
import RecordDetailPage from '../../../views/RecordDetailPage';
import { portfolioData } from '../../../data/portfolio';
import { pageMetadata } from '../../../lib/metadata';

export const dynamicParams = false;
export function generateStaticParams() {
  return records.map((record) => ({ id: record.id }));
}
type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const record = records.find((item) => item.id === id);
  return record
    ? pageMetadata(
        record.title || 'activities',
        '/activities/' + id,
        record.description || undefined,
      )
    : {};
}
export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!records.some((record) => record.id === id)) notFound();
  return <RecordDetailPage record={portfolioData.record('activities', id)} />;
}
