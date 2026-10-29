import { Link } from 'react-router-dom';
import type { ProjectSummary } from '../../types/portfolio';
import { projectPath } from '../../config/site';
import { Icon } from '../ui/Icon';

export function ProjectCard({
  project,
  featured = false,
  revealOrder = 0,
}: {
  project: ProjectSummary;
  featured?: boolean;
  revealOrder?: number;
}) {
  return (
    <Link
      to={projectPath(project.slug)}
      data-reveal
      data-reveal-order={revealOrder}
      className={`project-card ${featured ? 'project-card--featured' : ''}`}
    >
      {featured && project.image && (
        <div className="project-image">
          <img src={project.image} alt={`${project.title} 프로젝트 화면`} loading="lazy" />
        </div>
      )}
      <div className="project-card-content">
        <div className="card-title">
          <h3>{project.title}</h3>
          {!featured && <Icon name="arrow-forward" />}
        </div>
        <p className="project-summary">{project.summary}</p>
        {featured && <div className="divider" />}
        <p className="project-role">{project.role}</p>
      </div>
    </Link>
  );
}
