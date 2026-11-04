import HistoryPage from '../../views/HistoryPage';
import { historyPages } from '../../config/site';
import { pageMetadata } from '../../lib/metadata';
const config = historyPages.activities;
export const metadata = pageMetadata(config.title, '/activities', config.description);
export default function Page() {
  return <HistoryPage kind="activities" />;
}
