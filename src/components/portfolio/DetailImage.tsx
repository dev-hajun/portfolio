import { useEffect, useRef, useState } from 'react';

export interface DetailImageProps {
  src: string;
  alt: string;
  format: 'a4' | 'landscape';
}

export function DetailImage({ src, alt, format }: DetailImageProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <figure className={`detail-image detail-image--${format}`} data-reveal>
        <button
          className="detail-image-button"
          type="button"
          aria-label={`${alt} 크게 보기`}
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          <img src={src} alt={alt} />
        </button>
        <figcaption>이미지를 누르면 크게 볼 수 있습니다.</figcaption>
      </figure>
      <dialog
        className="image-viewer"
        ref={dialog}
        aria-label={alt}
        onClose={() => {
          setOpen(false);
          setZoomed(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="image-viewer-toolbar">
          <a href={src} target="_blank" rel="noopener noreferrer">
            원본 보기 ↗
          </a>
          <button
            className="image-viewer-zoom"
            type="button"
            aria-pressed={zoomed}
            onClick={() => setZoomed((value) => !value)}
          >
            {zoomed ? '축소' : '확대'}
          </button>
          <button
            type="button"
            className="image-viewer-close"
            aria-label="이미지 닫기"
            autoFocus
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <div className={`image-viewer-content ${zoomed ? 'image-viewer-content--zoomed' : ''}`}>
          <img src={src} alt={alt} />
        </div>
      </dialog>
    </>
  );
}
