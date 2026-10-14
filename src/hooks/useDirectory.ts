import { useSearchParams } from 'react-router-dom';

export function useDirectory() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const category = params.get('category') ?? '전체';
  const raw = Number(params.get('page') ?? '1');
  const page = Number.isSafeInteger(raw) && raw > 0 ? raw : 1;
  function update(key: string, value: string, resetPage = false) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (
          !value ||
          (key === 'page' && value === '1') ||
          (key === 'category' && value === '전체')
        ) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        if (resetPage) {
          next.delete('page');
        }
        return next;
      },
      { replace: key === 'q' },
    );
  }
  return {
    query,
    category,
    page,
    setQuery: (q: string) => update('q', q, true),
    setCategory: (c: string) => update('category', c, true),
    setPage: (p: number) => update('page', String(p)),
  };
}
