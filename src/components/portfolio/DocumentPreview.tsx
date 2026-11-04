'use client';

import { lazy, Suspense, useLayoutEffect, useRef } from 'react';

const PdfCanvas = lazy(() => import('./PdfCanvas'));

export function DocumentPreview({
  file,
  title,
  onClose,
}: {
  file: string;
  title: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog
      className="document-preview"
      ref={dialog}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          event.currentTarget.close();
      }}
    >
      <div className="document-preview-toolbar">
        <p>{title}</p>
        <div>
          <a href={file} target="_blank" rel="noopener noreferrer">
            원본 보기 ↗
          </a>
          <a href={file} download={`${title}.pdf`}>
            PDF 다운로드
          </a>
          <button
            type="button"
            className="document-preview-close"
            aria-label="미리보기 닫기"
            autoFocus
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
      </div>
      <Suspense
        fallback={
          <p className="document-status" role="status">
            문서를 불러오고 있습니다.
          </p>
        }
      >
        <PdfCanvas file={file} title={title} />
      </Suspense>
    </dialog>
  );
}
