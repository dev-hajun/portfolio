import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { useResource } from '../hooks/useResource';
import { paths, ui } from '../config/site';
import { AsyncContent } from '../components/ui/AsyncContent';
import { DetailPage } from '../components/portfolio/DetailPage';

export default function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const load = useCallback((signal: AbortSignal) => portfolioData.project(slug, signal), [slug]);
  const resource = useResource(load);
  return (
    <AsyncContent resource={resource}>
      {(project) => (
        <DetailPage
          eyebrow="PROJECT"
          title={project.title}
          description={project.summary}
          facts={[
            { label: 'R&R', value: project.role },
            { label: '진행 기간', value: project.period },
            { label: '기술 스택', value: project.stack.join(' · ') },
          ]}
          image={{ src: project.image, alt: `${project.title} 프로젝트 화면`, format: 'landscape' }}
          sections={[
            { title: '프로젝트 설명', content: project.description },
            { title: 'R&R', content: project.responsibilities },
          ]}
          back={{ to: paths.projects, label: ui.projects.back }}
        />
      )}
    </AsyncContent>
  );
}
