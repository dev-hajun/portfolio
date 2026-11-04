'use client';

import Link from 'next/link';
import { portfolioData } from '../data/portfolio';
import { useDirectory } from '../hooks/useDirectory';
import { activityPath, ui } from '../config/site';
import { PageIntro } from '../components/ui/PageIntro';
import { SearchField } from '../components/ui/SearchField';
import { Pagination } from '../components/ui/Pagination';
import { Icon } from '../components/ui/Icon';
import { hasText } from '../lib/content';

export default function OtherActivitiesPage() {
  const { query, category, page, setQuery, setCategory, setPage } = useDirectory();
  const data = portfolioData.activities(query, category, page);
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

        {data.items.length ? (
          <div className="directory-grid">
            {data.items.map((activity, index) => (
              <Link
                href={activityPath(activity.slug)}
                className="activity-card"
                data-reveal
                data-reveal-order={index % 4}
                key={activity.slug}
              >
                {(hasText(activity.category) || hasText(activity.period)) && (
                  <div className="activity-meta">
                    {hasText(activity.category) && <span>{activity.category}</span>}
                    {hasText(activity.period) && <span>{activity.period}</span>}
                  </div>
                )}
                {hasText(activity.title) && (
                  <div className="card-title">
                    <h3>{activity.title}</h3>
                    <Icon name="arrow-forward" />
                  </div>
                )}
                {hasText(activity.summary) && <p>{activity.summary}</p>}
              </Link>
            ))}
          </div>
        ) : (
          <p className="empty-state">
            {query || category !== '전체' ? ui.other.noResults : ui.other.empty}
          </p>
        )}
        <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
      </section>
    </>
  );
}
