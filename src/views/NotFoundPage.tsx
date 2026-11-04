import { PageIntro } from '../components/ui/PageIntro';
import { TextLink } from '../components/ui/TextLink';

export default function NotFoundPage() {
  return (
    <>
      <PageIntro
        eyebrow="404"
        title="페이지를 찾을 수 없습니다."
        description="주소를 확인하거나 홈으로 돌아가 주세요."
      />
      <div className="container page-back">
        <TextLink href="/">홈으로 돌아가기</TextLink>
      </div>
    </>
  );
}
