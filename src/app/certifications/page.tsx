import HistoryPage from '../../views/HistoryPage';
import { historyPages } from '../../config/site';
import { pageMetadata } from '../../lib/metadata';
const config = historyPages.certifications;
export const metadata = pageMetadata(config.title, '/certifications', config.description);
export default function Page() {
  return <HistoryPage kind="certifications" />;
}
