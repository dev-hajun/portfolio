import { hasText } from '../../lib/content';

export function DetailFacts({ facts }: { facts: { label: string; value?: string | null }[] }) {
  const visibleFacts = facts.filter((fact) => hasText(fact.value));
  if (!visibleFacts.length) return null;
  return (
    <dl className="detail-facts section-border" data-reveal>
      {visibleFacts.map((fact) => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DetailSection({ title, content }: { title: string; content?: string | null }) {
  if (!hasText(content)) return null;
  return (
    <section className="detail-section section-border" data-reveal>
      <h2>{title}</h2>
      <p>{content}</p>
    </section>
  );
}
