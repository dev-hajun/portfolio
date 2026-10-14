import type { AdminContent } from '../../shared/types';
import { entityConfig, entityKeys, itemsFor } from './config';
import type { AdminTab } from './useAdminManager';

interface AdminNavigationProps {
  tab: AdminTab;
  content: AdminContent | null;
  pending: boolean;
  onChange: (tab: AdminTab) => void;
}

export function AdminNavigation({ tab, content, pending, onChange }: AdminNavigationProps) {
  const tabs = [
    { key: 'home' as const, label: '홈 구성', count: null },
    ...entityKeys.map((key) => ({
      key,
      label: entityConfig[key].label,
      count: content ? itemsFor(content, key).length : '—',
    })),
  ];
  return (
    <nav className="admin-nav" aria-label="관리 메뉴">
      {tabs.map((item) => (
        <button
          key={item.key}
          disabled={pending}
          className={tab === item.key ? 'active' : ''}
          aria-pressed={tab === item.key}
          onClick={() => onChange(item.key)}
        >
          {item.label}
          {item.count !== null && <span>{item.count}</span>}
        </button>
      ))}
    </nav>
  );
}
