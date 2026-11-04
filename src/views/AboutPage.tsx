import Link from 'next/link';
import { paths, site, skills, recordLinks, ui } from '../config/site';
import { Button } from '../components/ui/Button';
import { TextLink } from '../components/ui/TextLink';
import { Icon } from '../components/ui/Icon';
import { Portrait } from '../components/portfolio/Portrait';
import { PersonalDetails } from '../components/portfolio/PersonalDetails';

export default function AboutPage() {
  return (
    <>
      <section className="container about-intro" data-reveal>
        <p className="eyebrow">{site.about.eyebrow}</p>
        <div className="about-hero-grid">
          <div className="about-identity">
            <h1>{site.about.title}</h1>
            <p className="page-description">{site.about.description}</p>
            <div className="about-actions">
              {site.resumeUrl ? (
                <a className="button button--outline" href={site.resumeUrl} download>
                  이력서 받아보기
                </a>
              ) : (
                <button
                  className="button button--outline"
                  type="button"
                  disabled
                  title="이력서를 준비하고 있습니다."
                >
                  이력서 받아보기
                </button>
              )}
              <Button href={paths.projects}>{ui.explore}</Button>
            </div>
          </div>
          <aside className="about-context">
            <Portrait variant="about" />
            <h2>{site.about.training}</h2>
            <p>{site.about.trainingDescription}</p>
            <p className="small">{site.about.trainingPeriod}</p>
          </aside>
        </div>
      </section>
      <PersonalDetails />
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
              <ul
                className={`skill-list ${skill.items.every((item) => !item.image) ? 'skill-list--text' : ''}`}
                aria-label={`${skill.title} 기술`}
              >
                {skill.items.map((item) => (
                  <li key={item.name}>
                    {item.image ? (
                      <img
                        className="skill-logo"
                        src={item.image}
                        alt={item.name}
                        title={item.name}
                        width={56}
                        height={48}
                        loading="lazy"
                      />
                    ) : (
                      item.name
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="container experience-section" aria-labelledby="overview-heading">
        <div className="section-heading" data-reveal>
          <h2 id="overview-heading">한눈에 보기</h2>
        </div>
        <div className="directory-grid section-border">
          {recordLinks.map((link, index) => (
            <Link
              href={link.to}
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
        <TextLink href={paths.projects}>{ui.explore}</TextLink>
      </div>
    </>
  );
}
