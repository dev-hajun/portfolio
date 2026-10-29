import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { useResource } from '../hooks/useResource';
import { paths, ui } from '../config/site';
import { AsyncContent } from '../components/ui/AsyncContent';
import { PageIntro } from '../components/ui/PageIntro';
import { TextLink } from '../components/ui/TextLink';
import { DetailFacts, DetailSection } from '../components/portfolio/DetailSections';

export default function ActivityDetailPage() {
  const { slug = '' } = useParams();
  const load = useCallback((signal: AbortSignal) => portfolioData.activity(slug, signal), [slug]);
  const resource = useResource(load);
  return (
    <AsyncContent resource={resource}>
      {(activity) => (
        <>
          <PageIntro
            eyebrow="기타활동 / 활동 기록"
            title={activity.title}
            description={activity.summary}
          />
          <div className="container">
            <DetailFacts
              facts={[
                { label: '활동 기간', value: activity.period },
                { label: '활동 유형', value: activity.category },
                { label: '담당 역할', value: activity.role },
              ]}
            />
            <DetailSection title="활동 내용" content={activity.content} />
            <DetailSection title="배운 점과 결과" content={activity.outcomes} />
            <div className="page-back section-border">
              <TextLink to={paths.other}>{ui.other.back}</TextLink>
            </div>
          </div>
        </>
      )}
    </AsyncContent>
  );
}
