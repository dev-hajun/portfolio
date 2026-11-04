import type { Project } from '../types/portfolio';
import { paths, ui } from '../config/site';
import { DetailPage } from '../components/portfolio/DetailPage';
import { ProjectContributions } from '../components/portfolio/ProjectContributions';
import { joinText } from '../lib/content';

export default function ProjectDetailPage({ project }: { project: Project }) {
  return (
    <DetailPage
      eyebrow="PROJECT"
      title={project.title}
      description={project.summary}
      facts={[
        { label: '담당 역할', value: project.role },
        { label: '진행 기간', value: project.period },
        { label: '기술 스택', value: joinText(project.stack) },
      ]}
      image={{ src: project.image, alt: `${project.title} 프로젝트 화면`, format: 'landscape' }}
      sections={[{ title: '프로젝트 설명', content: project.description }]}
      back={{ to: paths.projects, label: ui.projects.back }}
      officialLink={project.officialLink}
      retrospective={project.retrospective}
    >
      <ProjectContributions items={project.contributions} />
    </DetailPage>
  );
}
