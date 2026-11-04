'use client';

import { useEffect, useRef, useState } from 'react';
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
  type RenderTask,
} from 'pdfjs-dist';

GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs';

export default function PdfCanvas({ file, title }: { file: string; title: string }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setPdf(null);
    setPage(1);
    setError('');
    setBusy(true);
    const assets = '/pdfjs/';
    const task = getDocument({
      url: file,
      cMapUrl: `${assets}cmaps/`,
      cMapPacked: true,
      standardFontDataUrl: `${assets}standard_fonts/`,
      wasmUrl: `${assets}wasm/`,
    });
    void task.promise.then(
      (document) => {
        if (active) setPdf(document);
      },
      () => {
        if (active) {
          setError('문서를 미리 볼 수 없습니다. 원본 보기를 이용해 주세요.');
          setBusy(false);
        }
      },
    );
    return () => {
      active = false;
      void task.destroy().catch(() => {});
    };
  }, [file]);

  useEffect(() => {
    const element = wrapper.current;
    if (!element) return;
    const update = () => {
      const style = getComputedStyle(element);
      const next = {
        width: Math.max(
          1,
          Math.floor(
            element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
          ),
        ),
        height: Math.max(100, window.innerHeight - 230),
      };
      setSize((previous) =>
        previous.width === next.width && previous.height === next.height ? previous : next,
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!pdf || !canvas.current || !size.width) return;
    const element = canvas.current;
    let active = true;
    let render: RenderTask | undefined;
    setBusy(true);
    setError('');
    void pdf
      .getPage(page)
      .then(async (documentPage) => {
        if (!active) return;
        const original = documentPage.getViewport({ scale: 1 });
        const scale = Math.min(size.width / original.width, size.height / original.height);
        const viewport = documentPage.getViewport({ scale });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        element.width = Math.floor(viewport.width * pixelRatio);
        element.height = Math.floor(viewport.height * pixelRatio);
        element.style.width = `${viewport.width}px`;
        element.style.height = `${viewport.height}px`;
        render = documentPage.render({
          canvas: element,
          viewport,
          transform: pixelRatio === 1 ? undefined : [pixelRatio, 0, 0, pixelRatio, 0, 0],
        });
        await render.promise;
        if (active) setBusy(false);
      })
      .catch(() => {
        if (active) {
          setError('문서를 표시하지 못했습니다. 원본 보기를 이용해 주세요.');
          setBusy(false);
        }
      });
    return () => {
      active = false;
      render?.cancel();
    };
  }, [pdf, page, size]);

  return (
    <>
      <div className="document-preview-body" ref={wrapper} aria-busy={busy}>
        {busy && !error && (
          <p className="document-status" role="status">
            문서를 불러오고 있습니다.
          </p>
        )}
        {error && (
          <p className="document-status" role="alert">
            {error}
          </p>
        )}
        <canvas
          ref={canvas}
          role="img"
          aria-label={`${title} ${page}페이지`}
          hidden={Boolean(error)}
        />
      </div>
      {pdf && pdf.numPages > 1 && (
        <nav className="document-pagination" aria-label="문서 페이지">
          <button type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>
            이전
          </button>
          <span aria-live="polite">
            {page} / {pdf.numPages}
          </span>
          <button
            type="button"
            disabled={page >= pdf.numPages}
            onClick={() => setPage((value) => value + 1)}
          >
            다음
          </button>
        </nav>
      )}
    </>
  );
}
