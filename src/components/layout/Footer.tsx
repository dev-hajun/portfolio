import { Link } from 'react-router-dom';
import { projectPath, site } from '../../config/site';
import { usePortfolio } from '../../app/PortfolioProvider';
import { Icon } from '../ui/Icon';

export function Footer() {
  const { footer } = site;
  const { data } = usePortfolio();
  const groups = footer.groups.map((group) => ({
    ...group,
    links:
      group.key === 'featured'
        ? (data?.projects ?? []).map((project) => ({
            label: project.title,
            to: projectPath(project.slug),
          }))
        : group.links,
  }));
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top" data-reveal>
          <a className="footer-thanks" href={footer.thanksUrl} target="_blank" rel="noreferrer">
            {footer.thanks}
          </a>
          <nav className="footer-columns" aria-label="푸터 메뉴">
            {groups.map((group) => (
              <div key={group.key}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-contact" data-reveal>
          <p className="footer-prompt">{footer.prompt}</p>
          <div className="footer-policies-social">
            <ul className="footer-policies">
              {footer.policies.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="footer-socials">
              {footer.socials.map((link) => (
                <li key={link.label}>
                  <a href={link.href} aria-label={link.label} target="_blank" rel="noreferrer">
                    <Icon name={link.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom" data-reveal>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
