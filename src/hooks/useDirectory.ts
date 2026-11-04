import { useSyncExternalStore } from 'react';

const changeEvent = 'portfolio:directory-change';
const getSnapshot = () => window.location.search;
const getServerSnapshot = () => '';

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

// Next.js integrates native History updates. The server snapshot keeps the initial
// directory in static HTML; query filters are restored after hydration and on Back.
export function useDirectory() {
  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const params = new URLSearchParams(search);
  const query = params.get('q') ?? '';
  const category = params.get('category') ?? '전체';
  const raw = Number(params.get('page') ?? '1');
  const page = Number.isSafeInteger(raw) && raw > 0 ? raw : 1;
  function update(key: string, value: string, resetPage = false) {
    const next = new URLSearchParams(window.location.search);
    if (!value || (key === 'page' && value === '1') || (key === 'category' && value === '전체')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    if (resetPage) next.delete('page');
    const queryString = next.toString();
    const url = `${window.location.pathname}${queryString ? `?${queryString}` : ''}${window.location.hash}`;
    if (key === 'q') window.history.replaceState(null, '', url);
    else window.history.pushState(null, '', url);
    window.dispatchEvent(new Event(changeEvent));
  }
  return {
    query,
    category,
    page,
    setQuery: (value: string) => update('q', value, true),
    setCategory: (value: string) => update('category', value, true),
    setPage: (value: number) => update('page', String(value)),
  };
}
