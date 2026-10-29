import { PageIntro } from '../ui/PageIntro';
import { TextLink } from '../ui/TextLink';
import { DetailFacts, DetailSection } from './DetailSections';
import { DetailImage, type DetailImageProps } from './DetailImage';

interface DetailPageProps {
  eyebrow: string;
  title: string;
  description: string;
  facts: { label: string; value: string }[];
  sections: { title: string; content: string }[];
  image?: DetailImageProps;
  back: { to: string; label: string };
}

export function DetailPage({
  eyebrow,
  title,
  description,
  facts,
  sections,
  image,
  back,
}: DetailPageProps) {
  return (
    <>
      <PageIntro eyebrow={eyebrow} title={title} description={description} />
      <div className="container">
        <DetailFacts facts={facts} />
        {image?.src && <DetailImage {...image} />}
        {sections.map((section) => (
          <DetailSection key={section.title} {...section} />
        ))}
        <div className="page-back section-border">
          <TextLink to={back.to}>{back.label}</TextLink>
        </div>
      </div>
    </>
  );
}
