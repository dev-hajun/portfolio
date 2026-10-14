import { useEffect, useState, type FormEvent } from 'react';
import type { AdminContent, HomeSelection, RecentKind } from '../../shared/types';
import { historyPages } from '../config/site';

export function HomeEditor({
  content,
  onSave,
  pending,
}: {
  content: AdminContent;
  onSave: (value: HomeSelection) => Promise<void>;
  pending: boolean;
}) {
  const [featured, setFeatured] = useState<string[]>([]);
  const [recent, setRecent] = useState<HomeSelection['recent']>(content.home.recent);
  useEffect(() => {
    setFeatured(Array.from({ length: 3 }, (_, i) => content.home.featuredProjects[i] ?? ''));
    setRecent(content.home.recent);
  }, [content.home]);
  async function submit(e: FormEvent) {
    e.preventDefault();
    await onSave({ featuredProjects: featured.filter(Boolean), recent });
  }
  function move(index: number, direction: number) {
    setFeatured((values) => {
      const next = [...values];
      [next[index], next[index + direction]] = [next[index + direction], next[index]];
      return next;
    });
  }
  return (
    <form className="admin-home-form" onSubmit={submit}>
      <section className="admin-card">
        <div className="admin-section-title">
          <h2>주요 프로젝트 Top 3</h2>
          <p>홈·소개·푸터에 표시할 프로젝트와 순서를 선택합니다.</p>
        </div>
        <div className="admin-featured-selects">
          {featured.map((slug, i) => (
            <div key={i}>
              <label>
                <span className="admin-slot-number">0{i + 1}</span>
                <span>프로젝트 {i + 1}</span>
                <select
                  disabled={pending}
                  value={slug}
                  onChange={(e) =>
                    setFeatured((values) =>
                      values.map((v, index) => (index === i ? e.target.value : v)),
                    )
                  }
                >
                  <option value="">표시하지 않기</option>
                  {content.projects.map((p) => (
                    <option
                      key={p.slug}
                      value={p.slug}
                      disabled={featured.includes(p.slug) && slug !== p.slug}
                    >
                      {p.title}
                    </option>
                  ))}
                </select>
              </label>
              <div className="admin-slot-actions">
                <button
                  type="button"
                  className="admin-button"
                  aria-label={`프로젝트 ${i + 1} 위로`}
                  disabled={pending || i === 0}
                  onClick={() => move(i, -1)}
                >
                  위로
                </button>
                <button
                  type="button"
                  className="admin-button"
                  aria-label={`프로젝트 ${i + 1} 아래로`}
                  disabled={pending || i === featured.length - 1}
                  onClick={() => move(i, 1)}
                >
                  아래로
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="admin-card">
        <div className="admin-section-title">
          <h2>최근 교육, 활동, 수상 현황</h2>
          <p>각 분류에서 홈에 보여줄 기록을 하나씩 선택합니다. 내용은 해당 목록에서 수정하세요.</p>
        </div>
        <div className="admin-recent-selects">
          {(['education', 'activities', 'awards'] as RecentKind[]).map((kind) => (
            <label key={kind}>
              {historyPages[kind].title}
              <select
                disabled={pending}
                value={recent[kind] ?? ''}
                onChange={(e) =>
                  setRecent((value) => ({ ...value, [kind]: e.target.value || null }))
                }
              >
                <option value="">홈에서 숨기기</option>
                {content.records
                  .filter((r) => r.kind === kind)
                  .map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title}
                    </option>
                  ))}
              </select>
            </label>
          ))}
        </div>
      </section>
      <div className="admin-save-bar">
        <p>저장한 설정은 공개 페이지에 적용됩니다.</p>
        <button className="admin-button admin-button-primary" disabled={pending}>
          {pending ? '저장 중…' : '홈 구성 저장'}
        </button>
      </div>
    </form>
  );
}
