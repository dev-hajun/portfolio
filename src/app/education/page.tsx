import HistoryPage from '../../views/HistoryPage';
import { historyPages } from '../../config/site';
import { pageMetadata } from '../../lib/metadata';
const config = historyPages.education;
export const metadata = pageMetadata(config.title, '/education', config.description);
export default function Page() {
  return <HistoryPage kind="education" />;
}
