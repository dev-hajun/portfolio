import type { ReactNode } from 'react';
import { ui } from '../../config/site';
import { ApiError } from '../../lib/api';
import { TextLink } from './TextLink';

export function AsyncContent<T>({
  resource,
  children,
}: {
  resource: { data: T | null; error: Error | null; loading: boolean; retry: () => void };
  children: (data: T) => ReactNode;
}) {
  if (resource.loading) {
    return (
      <div className="container content-state" role="status">
        {ui.loading}
      </div>
    );
  }
  if (resource.error) {
    return (
      <div className="container content-state" role="alert">
        <p>
          {resource.error instanceof ApiError && resource.error.status === 404
            ? '요청하신 내용을 찾을 수 없습니다.'
            : ui.error}
        </p>
        {resource.error instanceof ApiError && resource.error.status === 404 ? (
          <TextLink to="/">홈으로 돌아가기</TextLink>
        ) : (
          <button type="button" className="button" onClick={resource.retry}>
            {ui.retry}
          </button>
        )}
      </div>
    );
  }
  return resource.data !== null ? children(resource.data) : null;
}
