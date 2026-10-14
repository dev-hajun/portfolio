import { Icon } from '../components/ui/Icon';

interface AdminHeaderProps {
  username?: string;
  pending: boolean;
  onLogout: () => Promise<void>;
}

export function AdminHeader({ username, pending, onLogout }: AdminHeaderProps) {
  return (
    <header className="admin-header">
      <p className="admin-wordmark">
        HAJUN <span>관리자</span>
      </p>
      <div className="admin-header-actions">
        <span className="admin-username">{username}</span>
        <a href="/" target="_blank" rel="noopener noreferrer">
          사이트 보기
          <Icon name="north-east" />
        </a>
        <button
          className="admin-button"
          disabled={pending}
          onClick={() => {
            void onLogout();
          }}
        >
          로그아웃
        </button>
      </div>
    </header>
  );
}
