import { createPortal } from 'react-dom';
import type { ClipboardNotice } from '../../hooks/useClipboard';

export function Toast({ notice }: { notice: ClipboardNotice | null }) {
  return createPortal(
    <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
      {notice && (
        <p className="toast-message" key={notice.id}>
          {notice.message}
        </p>
      )}
    </div>,
    document.body,
  );
}
