import type { ContributionItem, ProjectContribution } from '../../types/portfolio';
import { hasText } from '../../lib/content';
import { sourceLink } from '../../lib/source-links';
import { ContributionLinkButton } from './ContributionLinkButton';

function contributionItems(group: ProjectContribution) {
  return (group.items ?? []).filter(
    (item): item is ContributionItem =>
      item !== null &&
      (hasText(item.title) || hasText(item.description) || Boolean(sourceLink(item.link?.url))),
  );
}

export function ProjectContributions({
  items,
}: {
  items?: readonly (ProjectContribution | null)[] | null;
}) {
  const groups = (items ?? []).filter(
    (group): group is ProjectContribution =>
      group !== null &&
      (hasText(group.title) || hasText(group.description) || contributionItems(group).length > 0),
  );
  if (!groups.length) return null;

  return (
    <section
      className="contributions-section section-border"
      aria-labelledby="contributions-heading"
    >
      <h2 id="contributions-heading" data-reveal>
        기여 내용
      </h2>
      <div className="contribution-groups">
        {groups.map((group, groupIndex) => {
          const rows = contributionItems(group);
          const ItemTitle = hasText(group.title) ? 'h4' : 'h3';
          return (
            <article className="contribution-group" key={groupIndex}>
              {(hasText(group.title) || hasText(group.description)) && (
                <div className="contribution-heading" data-reveal>
                  {hasText(group.title) && <h3>{group.title}</h3>}
                  {hasText(group.description) && <p>{group.description}</p>}
                </div>
              )}
              {rows.length > 0 && (
                <div className="contribution-rows">
                  {rows.map((item, index) => (
                    <div
                      className={`contribution-row${sourceLink(item.link?.url) ? ' contribution-row--linked' : ''}`}
                      key={index}
                      data-reveal
                      data-reveal-order={index % 4}
                    >
                      <div className="contribution-content">
                        {hasText(item.title) && (
                          <ItemTitle className="contribution-item-title">{item.title}</ItemTitle>
                        )}
                        {hasText(item.description) && <p>{item.description}</p>}
                      </div>
                      <ContributionLinkButton link={item.link} />
                    </div>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
