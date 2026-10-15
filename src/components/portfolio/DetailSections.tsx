export function DetailFacts({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <dl className="detail-facts section-border" data-reveal>
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>{fact.value || '—'}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DetailSection({ title, content }: { title: string; content: string }) {
  return (
    <section className="detail-section section-border" data-reveal>
      <h2>{title}</h2>
      <p>{content || '내용을 준비하고 있습니다.'}</p>
    </section>
  );
}
