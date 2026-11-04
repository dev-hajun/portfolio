import ProjectsPage from '../../views/ProjectsPage';
import { ui } from '../../config/site';
import { pageMetadata } from '../../lib/metadata';
export const metadata = pageMetadata(ui.projects.title, '/projects', ui.projects.description);
export default ProjectsPage;
