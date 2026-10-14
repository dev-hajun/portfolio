import { Icon } from './Icon';

export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}) {
  if (totalPages <= 1) {
    return null;
  }
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => start + i);
  return (
    <nav aria-label="페이지 선택" className="pagination">
      <button aria-label="이전 페이지" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <Icon name="arrow-forward" className="reverse" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          aria-label={`${p} 페이지`}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        aria-label="다음 페이지"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        <Icon name="arrow-forward" />
      </button>
    </nav>
  );
}
