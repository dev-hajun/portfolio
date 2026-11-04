import Link from 'next/link';
import type { ProjectSummary } from '../../types/portfolio';
import { projectPath } from '../../config/site';
import { Icon } from '../ui/Icon';
import { hasText } from '../../lib/content';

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
      href={projectPath(project.slug)}
      data-reveal
      data-reveal-order={revealOrder}
      className={`project-card ${featured ? 'project-card--featured' : ''}`}
    >
      {featured && hasText(project.image) && (
        <div className="project-image">
          <img src={project.image} alt={`${project.title} 프로젝트 화면`} loading="lazy" />
        </div>
      )}
      <div className="project-card-content">
        {hasText(project.title) && (
          <div className="card-title">
            <h3>{project.title}</h3>
            {!featured && <Icon name="arrow-forward" />}
          </div>
        )}
        {hasText(project.summary) && <p className="project-summary">{project.summary}</p>}
        {hasText(project.role) && (
          <>
            {featured && <div className="divider" />}
            <p className="project-role">{project.role}</p>
          </>
        )}
      </div>
    </Link>
  );
}
