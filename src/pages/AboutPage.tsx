import { Link } from 'react-router-dom';
import { usePortfolio } from '../app/PortfolioProvider';
import { paths, site, skills, recordLinks, ui, projectPath } from '../config/site';
import { Button } from '../components/ui/Button';
import { TextLink } from '../components/ui/TextLink';
import { Icon } from '../components/ui/Icon';
import { AsyncContent } from '../components/ui/AsyncContent';
import { Portrait } from '../components/portfolio/Portrait';

export default function AboutPage() {
  const resource = usePortfolio();
  return (
    <>
      <section className="container about-intro" data-reveal>
        <p className="eyebrow">{site.about.eyebrow}</p>
        <div className="about-hero-grid">
          <div className="about-identity">
            <h1>{site.about.title}</h1>
            <p className="page-description">{site.about.description}</p>
            <Button to={paths.projects}>{ui.explore}</Button>
          </div>
          <aside className="about-context">
            <Portrait variant="about" />
            <h2>{site.about.training}</h2>
            <p>{site.about.trainingDescription}</p>
            <p className="small">{site.about.trainingPeriod}</p>
          </aside>
        </div>
      </section>
      <section className="container responsibilities section-border">
        <h2 data-reveal>프로젝트에서 맡은 역할</h2>
        <p className="section-description">
          개발부터 제품 기획과 UI/UX까지, 프로젝트마다 맡은 일을 소개합니다.
        </p>
        <AsyncContent resource={resource}>
          {(data) => (
            <div className="role-list">
              {data.projects.map((project, index) => (
                <Link
                  to={projectPath(project.slug)}
                  className="role-row"
                  key={project.slug}
                  data-reveal
                  data-reveal-order={index % 4}
                >
                  <div>
                    <div className="card-title">
                      <h3>{project.title}</h3>
                      <Icon name="arrow-forward" />
                    </div>
                    <p className="small muted">{project.summary}</p>
                  </div>
                  <div>
                    <p className="role-description">{project.responsibilities}</p>
                    <p className="small muted">R&R / {project.role}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </AsyncContent>
      </section>
      <section className="container skills-section">
        <div className="section-heading" data-reveal>
          <h2>다루는 기술</h2>
          <span className="small muted">01</span>
        </div>
        <div className="skills-grid section-border">
          {skills.map((skill, index) => (
            <div key={skill.title} data-reveal data-reveal-order={index}>
              <h3>
                <Icon name={skill.icon} />
                {skill.title}
              </h3>
              <p>{skill.lines.join('\n')}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container experience-section section-border">
        <h2 data-reveal>경험과 기록</h2>
        <p className="section-description">
          교육, 수상, 자격증과 다양한 활동을 분류별로 정리했습니다.
        </p>
        <div className="directory-grid">
          {recordLinks.map((link, index) => (
            <Link
              to={link.to}
              className="category-card"
              key={link.to}
              data-reveal
              data-reveal-order={index % 4}
            >
              <div className="card-title">
                <h3>{link.label}</h3>
                <Icon name="arrow-forward" />
              </div>
              <p>{link.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <div className="container page-back section-border" data-reveal>
        <TextLink to={paths.projects}>{ui.explore}</TextLink>
      </div>
    </>
  );
}
