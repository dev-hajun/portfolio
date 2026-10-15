import { usePortfolio } from '../app/PortfolioProvider';
import { site, paths, ui, recentGroups } from '../config/site';
import { AsyncContent } from '../components/ui/AsyncContent';
import { Button } from '../components/ui/Button';
import { TextLink } from '../components/ui/TextLink';
import { Portrait } from '../components/portfolio/Portrait';
import { ProjectCard } from '../components/portfolio/ProjectCard';
import { HistoryList } from '../components/portfolio/HistoryList';

export default function HomePage() {
  const resource = usePortfolio();
  return (
    <AsyncContent resource={resource}>
      {(data) => (
        <>
          <section className="container home-hero" data-reveal>
            <div className="home-identity">
              <div className="home-name">
                <p className="eyebrow">{site.hero.eyebrow}</p>
                <h1>{site.name}</h1>
                <p className="english-name">{site.englishName}</p>
              </div>
              <p className="greeting">
                {site.hero.greeting} <strong>{site.hero.role}</strong> {site.hero.suffix}
              </p>
              <Button to={paths.projects}>{ui.explore}</Button>
            </div>
            <Portrait />
          </section>
          {data.projects.length > 0 && (
            <section
              className="container selected-section section-border"
              aria-labelledby="selected-heading"
            >
              <h2 id="selected-heading" data-reveal>
                {ui.selected}
              </h2>
              <div className="featured-grid">
                {data.projects.map((project, index) => (
                  <ProjectCard project={project} featured key={project.slug} revealOrder={index} />
                ))}
              </div>
            </section>
          )}
          {recentGroups.some((group) => data[group.key].length > 0) && (
            <section
              className="container recent-section section-border"
              aria-labelledby="recent-heading"
            >
              <h2 id="recent-heading" data-reveal>
                {ui.recent}
              </h2>
              {recentGroups
                .filter((group) => data[group.key].length > 0)
                .map((group) => (
                  <section key={group.key} className="recent-group">
                    <div className="recent-group-heading" data-reveal>
                      <p className="eyebrow">{group.eyebrow}</p>
                      <h3>{group.title}</h3>
                    </div>
                    <HistoryList records={data[group.key]} compact />
                  </section>
                ))}
              <TextLink to={paths.about}>{ui.allHistory}</TextLink>
            </section>
          )}
        </>
      )}
    </AsyncContent>
  );
}
