import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../lib/api';
import { useResource } from '../hooks/useResource';
import { paths, ui } from '../config/site';
import { PageIntro } from '../components/ui/PageIntro';
import { AsyncContent } from '../components/ui/AsyncContent';
import { TextLink } from '../components/ui/TextLink';
import { DetailFacts, DetailSection } from '../components/portfolio/DetailSections';

export default function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const load = useCallback((signal: AbortSignal) => api.project(slug, signal), [slug]);
  const resource = useResource(load);
  return (
    <AsyncContent resource={resource}>
      {(project) => (
        <>
          <PageIntro eyebrow="PROJECT" title={project.title} description={project.summary} />
          <div className="container">
            <DetailFacts
              facts={[
                { label: 'R&R', value: project.role },
                { label: '진행 기간', value: project.period },
                { label: '기술 스택', value: project.stack.join(' · ') },
              ]}
            />
            <DetailSection title="프로젝트 설명" content={project.description} />
            <DetailSection title="R&R" content={project.responsibilities} />
            <div className="page-back section-border">
              <TextLink to={paths.projects}>{ui.projects.back}</TextLink>
            </div>
          </div>
        </>
      )}
    </AsyncContent>
  );
}
