import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { useResource } from '../hooks/useResource';
import { useDirectory } from '../hooks/useDirectory';
import { activityPath, ui } from '../config/site';
import { PageIntro } from '../components/ui/PageIntro';
import { AsyncContent } from '../components/ui/AsyncContent';
import { SearchField } from '../components/ui/SearchField';
import { Pagination } from '../components/ui/Pagination';
import { Icon } from '../components/ui/Icon';

export default function OtherActivitiesPage() {
  const { query, category, page, setQuery, setCategory, setPage } = useDirectory();
  const load = useCallback(
    (signal: AbortSignal) => portfolioData.activities(query, category, page, signal),
    [query, category, page],
  );
  const resource = useResource(load);
  return (
    <>
      <PageIntro {...ui.other} />
      <section className="container record-section section-border">
        <div className="section-heading directory-heading" data-reveal>
          <h2>{ui.other.heading}</h2>
          <SearchField value={query} onChange={setQuery} label={ui.other.search} />
        </div>
        <div className="filters" data-reveal role="group" aria-label="활동 유형">
          {ui.other.categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <AsyncContent resource={resource}>
          {(data) => (
            <>
              {data.items.length ? (
                <div className="directory-grid">
                  {data.items.map((activity, index) => (
                    <Link
                      to={activityPath(activity.slug)}
                      className="activity-card"
                      data-reveal
                      data-reveal-order={index % 4}
                      key={activity.slug}
                    >
                      <div className="activity-meta">
                        <span>{activity.category}</span>
                        <span>{activity.period}</span>
                      </div>
                      <div className="card-title">
                        <h3>{activity.title}</h3>
                        <Icon name="arrow-forward" />
                      </div>
                      <p>{activity.summary}</p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="empty-state">
                  {query || category !== '전체' ? ui.other.noResults : ui.other.empty}
                </p>
              )}
              <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
            </>
          )}
        </AsyncContent>
      </section>
    </>
  );
}
