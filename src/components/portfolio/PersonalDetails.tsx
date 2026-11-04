import { site } from '../../config/site';
import { hasText } from '../../lib/content';

export function PersonalDetails() {
  const details = [
    {
      label: '이름',
      value: site.name,
      note: hasText(site.previousName) ? `개명 전: ${site.previousName}` : '',
    },
    { label: '영문 이름', value: site.englishName },
    { label: '출생연도', value: site.birthYear },
    { label: '이메일', value: site.email, href: `mailto:${site.email}` },
  ].filter((detail) => hasText(detail.value));

  if (!details.length) return null;

  return (
    <section
      className="container personal-section section-border"
      aria-labelledby="personal-heading"
    >
      <h2 id="personal-heading" data-reveal>
        인적사항
      </h2>
      <dl className="personal-details">
        {details.map((detail, index) => (
          <div key={detail.label} data-reveal data-reveal-order={index % 2}>
            <dt>{detail.label}</dt>
            <dd className={hasText(detail.note) ? 'personal-name' : undefined}>
              {detail.href ? <a href={detail.href}>{detail.value}</a> : detail.value}
              {hasText(detail.note) && <span className="personal-name-note">{detail.note}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
