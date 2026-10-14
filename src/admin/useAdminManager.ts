import { useEffect, useState } from 'react';
import type { AdminContent, AdminSession, HomeSelection } from '../../shared/types';
import { adminApi, AdminApiError } from './api';
import { itemId, itemsFor, type AdminItem, type EntityKey } from './config';

export type AdminTab = EntityKey | 'home';

export function useAdminManager() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [content, setContent] = useState<AdminContent | null>(null);
  const [tab, setTab] = useState<AdminTab>('home');
  const [editor, setEditor] = useState<{ item: AdminItem | null } | null>(null);
  const [search, setSearch] = useState('');
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminItem | null>(null);

  useEffect(() => {
    document.title = '관리자 · HAJUN';
    let active = true;
    adminApi
      .session()
      .then((value) => {
        if (active) {
          setSession(value);
        }
      })
      .catch(() => {
        if (active) {
          setSession({ authenticated: false });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!session?.authenticated) {
      return;
    }
    let active = true;
    adminApi
      .content()
      .then((value) => {
        if (active) {
          setContent(value);
        }
      })
      .catch((error) => {
        if (active) {
          handleError(error);
        }
      });
    return () => {
      active = false;
    };
  }, [session?.authenticated]);

  function handleError(error: unknown) {
    if (error instanceof AdminApiError && error.status === 401) {
      setSession({ authenticated: false });
      setContent(null);
      setDeleteTarget(null);
      setEditor(null);
    }
    setError(error instanceof Error ? error.message : '요청을 처리하지 못했습니다.');
  }

  async function perform(action: () => Promise<void>) {
    setPending(true);
    setError('');
    setMessage('');
    try {
      await action();
    } catch (error) {
      handleError(error);
    } finally {
      setPending(false);
    }
  }

  function switchTab(next: AdminTab) {
    setTab(next);
    setEditor(null);
    setSearch('');
    setError('');
    setMessage('');
  }

  async function saveHome(value: HomeSelection) {
    await perform(async () => {
      await adminApi.home(value);
      setContent(await adminApi.content());
      setMessage('홈 구성을 저장했습니다.');
    });
  }

  async function saveItem(value: Record<string, unknown>) {
    if (tab === 'home') {
      return;
    }
    await perform(async () => {
      setContent(await adminApi.save(tab, value, editor?.item ? itemId(editor.item) : undefined));
      setEditor(null);
      setMessage('저장했습니다.');
    });
  }

  async function removeItem(item: AdminItem) {
    if (tab === 'home') {
      return;
    }
    await perform(async () => {
      setContent(await adminApi.remove(tab, itemId(item)));
      if (editor?.item && itemId(editor.item) === itemId(item)) {
        setEditor(null);
      }
      setDeleteTarget(null);
      setMessage('삭제했습니다.');
    });
  }

  const allItems = content && tab !== 'home' ? itemsFor(content, tab) : [];
  const normalizedSearch = search.toLocaleLowerCase();
  const filteredItems = allItems.filter((item) => {
    const description = 'summary' in item ? item.summary : item.description;
    return `${item.title} ${description}`.toLocaleLowerCase().includes(normalizedSearch);
  });
  const nextOrder =
    Math.max(-1, ...allItems.map((item) => ('sortOrder' in item ? item.sortOrder : -1))) + 1;

  function login(value: AdminSession) {
    setSession(value);
    setError('');
    setMessage('');
  }

  async function logout() {
    await perform(async () => {
      await adminApi.logout();
      setSession({ authenticated: false });
      setContent(null);
    });
  }

  async function reloadContent() {
    await perform(async () => {
      setContent(await adminApi.content());
    });
  }

  function editItem(item: AdminItem | null) {
    setEditor({ item });
    setError('');
  }

  return {
    session,
    content,
    tab,
    editor,
    search,
    pending,
    message,
    error,
    deleteTarget,
    allItems,
    filteredItems,
    nextOrder,
    login,
    logout,
    reloadContent,
    switchTab,
    editItem,
    closeEditor: () => setEditor(null),
    setSearch,
    setDeleteTarget,
    saveHome,
    saveItem,
    removeItem,
    handleError,
  };
}
