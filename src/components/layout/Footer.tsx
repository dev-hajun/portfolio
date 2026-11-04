import Link from 'next/link';
import { projectPath, site } from '../../config/site';
import { portfolioData } from '../../data/portfolio';
import { SocialLinks } from '../portfolio/SocialLinks';
import { hasText } from '../../lib/content';

export function Footer() {
  const { footer } = site;
  const data = portfolioData.home();
  const groups = footer.groups.map((group) => ({
    ...group,
    links:
      group.key === 'featured'
        ? (data?.projects ?? [])
            .filter((project) => hasText(project.title))
            .map((project) => ({
              label: project.title,
              to: projectPath(project.slug),
            }))
        : group.links,
  }));
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top" data-reveal>
          <Link className="footer-thanks" href={footer.thanksUrl}>
            {footer.thanks}
          </Link>
          <nav className="footer-columns" aria-label="푸터 메뉴">
            {groups
              .filter((group) => group.links.length > 0)
              .map((group) => (
                <div className="footer-column" key={group.key}>
                  <h2>{group.title}</h2>
                  <ul>
                    {group.links.map((link) => (
                      <li key={link.to}>
                        <Link href={link.to}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </nav>
        </div>
        <div className="footer-contact" data-reveal>
          <p className="footer-prompt">{footer.prompt}</p>
          <SocialLinks />
        </div>
        <div className="footer-bottom" data-reveal>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
