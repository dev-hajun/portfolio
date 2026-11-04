import type { ReactNode } from 'react';
import { PageIntro } from '../ui/PageIntro';
import { TextLink } from '../ui/TextLink';
import { DetailFacts, DetailSection } from './DetailSections';
import { DetailImage, type DetailImageProps } from './DetailImage';
import { DetailLinks } from './DetailLinks';
import { DocumentActions } from './DocumentActions';
import { documentUrl } from '../../data/documents';
import type { OfficialLink, Retrospective } from '../../types/portfolio';

interface DetailPageProps {
  eyebrow: string;
  title?: string | null;
  description?: string | null;
  facts: { label: string; value?: string | null }[];
  sections: { title: string; content?: string | null }[];
  image?: DetailImageProps;
  back: { to: string; label: string };
  officialLink?: OfficialLink | null;
  retrospective?: Retrospective | null;
  pdf?: string | null;
  children?: ReactNode;
}

export function DetailPage({
  eyebrow,
  title,
  description,
  facts,
  sections,
  image,
  back,
  officialLink,
  retrospective,
  pdf,
  children,
}: DetailPageProps) {
  return (
    <>
      <PageIntro
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={
          <DetailLinks officialLink={officialLink} retrospective={retrospective}>
            {documentUrl(pdf) && <DocumentActions pdf={pdf} title={title} />}
          </DetailLinks>
        }
      />
      <div className="container">
        <DetailFacts facts={facts} />
        {image && <DetailImage {...image} />}
        {sections.map((section) => (
          <DetailSection key={section.title} {...section} />
        ))}
        {children}
        <div className="page-back section-border">
          <TextLink href={back.to}>{back.label}</TextLink>
        </div>
      </div>
    </>
  );
}
