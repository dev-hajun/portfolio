'use client';

import { useState } from 'react';
import { documentUrl } from '../../data/documents';
import { DocumentPreview } from './DocumentPreview';
import { hasText } from '../../lib/content';

export function DocumentActions({
  pdf,
  title,
  className = '',
}: {
  pdf?: string | null;
  title?: string | null;
  className?: string;
}) {
  const [preview, setPreview] = useState(false);
  const url = documentUrl(pdf);
  const documentTitle = hasText(title) ? title : '증빙 문서';
  if (!url) return null;

  return (
    <div className={`document-actions ${className}`} aria-label={`${documentTitle} 증빙 문서`}>
      <button
        type="button"
        className="button"
        title={`${documentTitle} 증빙 보기`}
        aria-haspopup="dialog"
        onClick={() => setPreview(true)}
      >
        증빙 보기
      </button>
      {preview && (
        <DocumentPreview file={url} title={documentTitle} onClose={() => setPreview(false)} />
      )}
    </div>
  );
}
