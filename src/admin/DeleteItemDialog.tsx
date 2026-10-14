import { useEffect, useRef } from 'react';
import type { AdminItem } from './config';

interface DeleteItemDialogProps {
  item: AdminItem | null;
  pending: boolean;
  onClose: () => void;
  onConfirm: (item: AdminItem) => Promise<void>;
}

export function DeleteItemDialog({ item, pending, onClose, onConfirm }: DeleteItemDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (item && !dialog.current?.open) {
      dialog.current?.showModal();
    } else if (!item && dialog.current?.open) {
      dialog.current.close();
    }
  }, [item]);
  return (
    <dialog
      className="admin-delete-dialog"
      ref={dialog}
      aria-labelledby="admin-delete-title"
      onClose={onClose}
      onCancel={(event) => {
        if (pending) {
          event.preventDefault();
        }
      }}
    >
      <h2 id="admin-delete-title">항목을 삭제할까요?</h2>
      <p>{item?.title}</p>
      <div className="admin-form-actions">
        <button className="admin-button" disabled={pending} onClick={onClose}>
          취소
        </button>
        <button
          className="admin-button admin-button-primary"
          disabled={pending}
          onClick={() => {
            if (item) {
              void onConfirm(item);
            }
          }}
        >
          {pending ? '삭제 중…' : '삭제 확인'}
        </button>
      </div>
    </dialog>
  );
}
