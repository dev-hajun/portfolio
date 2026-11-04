'use client';

import { ui } from '../config/site';
import { portfolioData } from '../data/portfolio';
import { useDirectory } from '../hooks/useDirectory';
import { PageIntro } from '../components/ui/PageIntro';
import { SearchField } from '../components/ui/SearchField';
import { Pagination } from '../components/ui/Pagination';
import { ProjectCard } from '../components/portfolio/ProjectCard';

export default function ProjectsPage() {
  const { query, page, setQuery, setPage } = useDirectory();
  const data = portfolioData.projects(query, page);
  return (
    <>
      <PageIntro {...ui.projects} />
      <section className="container directory-section">
        <div className="section-heading directory-heading" data-reveal>
          <h2>
            {ui.projects.heading}
            <span className="inline-count">{data.total}</span>
          </h2>
          <SearchField value={query} onChange={setQuery} label={ui.projects.search} />
        </div>
        <div className="divider" />

        {data.items.length ? (
          <div className="directory-grid" aria-live="polite">
            {data.items.map((project, index) => (
              <ProjectCard project={project} key={project.slug} revealOrder={index % 4} />
            ))}
          </div>
        ) : (
          <p className="empty-state">{ui.projects.empty}</p>
        )}
        <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
      </section>
    </>
  );
}
