import records from '../../../../content/certification.json';
import { LegacyRedirect } from '../../../components/layout/LegacyRedirect';
import HistoryPage from '../../../views/HistoryPage';
import { historyPages } from '../../../config/site';
import { pageMetadata } from '../../../lib/metadata';

export const dynamicParams = false;
export const metadata = pageMetadata(
  historyPages.certifications.title,
  '/certifications',
  historyPages.certifications.description,
);

export function generateStaticParams() {
  return records.map((record) => ({ id: record.id }));
}

export default function Page() {
  return (
    <>
      <LegacyRedirect href="/certifications/" />
      <HistoryPage kind="certifications" />
    </>
  );
}
