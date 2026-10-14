import { entityConfig, itemId } from './config';
import { useAdminManager } from './useAdminManager';
import { AdminHeader } from './AdminHeader';
import { AdminNavigation } from './AdminNavigation';
import { AdminItemList } from './AdminItemList';
import { DeleteItemDialog } from './DeleteItemDialog';
import { LoginForm } from './LoginForm';
import { HomeEditor } from './HomeEditor';
import { EntityEditor } from './EntityEditor';
import './admin.css';

export default function AdminPage() {
  const manager = useAdminManager();
  const { session, content, tab, editor, pending, error, message } = manager;

  if (session === null) {
    return (
      <div className="admin-loading" role="status">
        관리자 정보를 확인하고 있습니다.
      </div>
    );
  }
  if (!session.authenticated) {
    return <LoginForm notice={error} onLogin={manager.login} />;
  }

  const title = tab === 'home' ? '홈 구성' : entityConfig[tab].label;
  const description =
    tab === 'home'
      ? '대표 프로젝트와 최근 현황을 한곳에서 관리합니다.'
      : entityConfig[tab].description;

  return (
    <div className="admin-shell">
      <AdminHeader username={session.username} pending={pending} onLogout={manager.logout} />
      <div className="admin-workspace">
        <AdminNavigation
          tab={tab}
          content={content}
          pending={pending}
          onChange={manager.switchTab}
        />
        <main className="admin-main">
          <div className="admin-page-heading">
            <div>
              <p className="admin-eyebrow">PORTFOLIO MANAGER</p>
              <h1>{title}</h1>
              <p className="admin-muted">{description}</p>
            </div>
            {tab !== 'home' && (
              <button
                className="admin-button admin-button-primary"
                disabled={pending || !content}
                onClick={() => manager.editItem(null)}
              >
                + {title} 추가
              </button>
            )}
          </div>
          {error && (
            <p className="admin-notice admin-error" role="alert">
              {error}
            </p>
          )}
          {message && (
            <p className="admin-notice" role="status">
              {message}
            </p>
          )}

          {!content ? (
            <div className="admin-card">
              <p role="status">콘텐츠를 불러오고 있습니다.</p>
              {error && (
                <button
                  className="admin-button"
                  onClick={() => {
                    void manager.reloadContent();
                  }}
                >
                  다시 시도
                </button>
              )}
            </div>
          ) : tab === 'home' ? (
            <HomeEditor content={content} onSave={manager.saveHome} pending={pending} />
          ) : (
            <div className={`admin-columns ${editor ? 'admin-columns--editing' : ''}`}>
              <AdminItemList
                items={manager.filteredItems}
                total={manager.allItems.length}
                search={manager.search}
                pending={pending}
                onSearch={manager.setSearch}
                onEdit={manager.editItem}
                onDelete={manager.setDeleteTarget}
              />
              {editor && (
                <EntityEditor
                  key={`${tab}:${editor.item ? itemId(editor.item) : 'new'}`}
                  entity={tab}
                  item={editor.item}
                  nextOrder={manager.nextOrder}
                  pending={pending}
                  onSave={manager.saveItem}
                  onClose={manager.closeEditor}
                  onError={manager.handleError}
                />
              )}
            </div>
          )}
        </main>
      </div>
      <DeleteItemDialog
        item={manager.deleteTarget}
        pending={pending}
        onClose={() => manager.setDeleteTarget(null)}
        onConfirm={manager.removeItem}
      />
    </div>
  );
}
