import { itemId, type AdminItem } from './config';

interface AdminItemListProps {
  items: AdminItem[];
  total: number;
  search: string;
  pending: boolean;
  onSearch: (value: string) => void;
  onEdit: (item: AdminItem) => void;
  onDelete: (item: AdminItem) => void;
}

export function AdminItemList({
  items,
  total,
  search,
  pending,
  onSearch,
  onEdit,
  onDelete,
}: AdminItemListProps) {
  return (
    <section className="admin-card admin-list">
      <div className="admin-list-toolbar">
        <span>전체 {total}개</span>
        <label className="admin-search">
          <span className="sr-only">항목 검색</span>
          <input
            type="search"
            value={search}
            placeholder="제목 또는 설명 검색"
            onChange={(event) => onSearch(event.target.value)}
          />
        </label>
      </div>
      {items.length ? (
        <ul>
          {items.map((item) => (
            <li key={itemId(item)}>
              <div className="admin-item-copy">
                <h2>{item.title}</h2>
                <p>{'summary' in item ? item.summary : item.period}</p>
                {'featuredOrder' in item && item.featuredOrder !== null && (
                  <span className="admin-badge">주요 프로젝트 {item.featuredOrder}</span>
                )}
              </div>
              <div className="admin-item-actions">
                <button
                  className="admin-button"
                  aria-label={`${item.title} 수정`}
                  disabled={pending}
                  onClick={() => onEdit(item)}
                >
                  수정
                </button>
                <button
                  className="admin-button admin-button-danger"
                  aria-label={`${item.title} 삭제`}
                  disabled={pending}
                  onClick={() => onDelete(item)}
                >
                  삭제
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="admin-empty">
          {search
            ? '검색 결과가 없습니다.'
            : '아직 등록된 항목이 없습니다. 새 항목을 추가해 보세요.'}
        </div>
      )}
    </section>
  );
}
