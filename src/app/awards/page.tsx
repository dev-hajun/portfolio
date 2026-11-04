import HistoryPage from '../../views/HistoryPage';
import { historyPages } from '../../config/site';
import { pageMetadata } from '../../lib/metadata';
const config = historyPages.awards;
export const metadata = pageMetadata(config.title, '/awards', config.description);
export default function Page() {
  return <HistoryPage kind="awards" />;
}
