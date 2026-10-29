import { useCallback } from 'react';
import { ui } from '../config/site';
import { portfolioData } from '../data/portfolio';
import { useDirectory } from '../hooks/useDirectory';
import { useResource } from '../hooks/useResource';
import { PageIntro } from '../components/ui/PageIntro';
import { AsyncContent } from '../components/ui/AsyncContent';
import { SearchField } from '../components/ui/SearchField';
import { Pagination } from '../components/ui/Pagination';
import { ProjectCard } from '../components/portfolio/ProjectCard';

export default function ProjectsPage() {
  const { query, page, setQuery, setPage } = useDirectory();
  const load = useCallback(
    (signal: AbortSignal) => portfolioData.projects(query, page, signal),
    [query, page],
  );
  const resource = useResource(load);
  return (
    <>
      <PageIntro {...ui.projects} />
      <section className="container directory-section">
        <div className="section-heading directory-heading" data-reveal>
          <h2>
            {ui.projects.heading}
            {resource.data && <span className="inline-count">{resource.data.total}</span>}
          </h2>
          <SearchField value={query} onChange={setQuery} label={ui.projects.search} />
        </div>
        <div className="divider" />
        <AsyncContent resource={resource}>
          {(data) => (
            <>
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
            </>
          )}
        </AsyncContent>
      </section>
    </>
  );
}
