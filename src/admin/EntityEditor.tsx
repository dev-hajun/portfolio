import { useState, type FormEvent } from 'react';
import { FormField } from './FormField';
import { initialFormValues, formPayload } from './form-values';
import { useImageUpload } from './useImageUpload';
import { entityConfig, type AdminItem, type EntityKey } from './config';

export function EntityEditor({
  entity,
  item,
  nextOrder,
  pending,
  onSave,
  onClose,
  onError,
}: {
  entity: EntityKey;
  item: AdminItem | null;
  nextOrder: number;
  pending: boolean;
  onSave: (value: Record<string, unknown>) => Promise<void>;
  onClose: () => void;
  onError: (error: unknown) => void;
}) {
  const config = entityConfig[entity];
  const [values, setValues] = useState(() => initialFormValues(config.fields, item, nextOrder));
  const setFieldValue = (name: string, value: string) =>
    setValues((current) => ({ ...current, [name]: value }));
  const { uploading, upload } = useImageUpload((url) => setFieldValue('image', url), onError);

  async function submit(event: FormEvent) {
    event.preventDefault();
    await onSave(formPayload(config.fields, values));
  }
  return (
    <section className="admin-card admin-editor">
      <div className="admin-editor-heading">
        <h2>
          {config.label} {item ? '수정' : '추가'}
        </h2>
        <button type="button" className="admin-button" onClick={onClose} disabled={pending}>
          닫기
        </button>
      </div>
      <form onSubmit={submit} className="admin-form">
        {config.fields.map((field) => (
          <label key={field.name}>
            {field.label}
            {field.required && <span className="admin-required"> *</span>}
            <FormField
              field={field}
              value={values[field.name]}
              onChange={(value) => setFieldValue(field.name, value)}
            />
            {field.type === 'tags' && <small>쉼표로 구분해서 입력합니다.</small>}
            {field.type === 'image' && (
              <>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  aria-label="대표 이미지 업로드"
                  disabled={uploading || pending}
                  onChange={(e) => {
                    void upload(e.target.files?.[0]);
                  }}
                />
                <small>
                  {uploading
                    ? '이미지 업로드 중…'
                    : 'PNG · JPG · WebP / 최대 4MB. 업로드 후 저장을 눌러 적용합니다.'}
                </small>
                {values.image && (
                  <img
                    className="admin-image-preview"
                    src={values.image}
                    alt="대표 이미지 미리보기"
                  />
                )}
              </>
            )}
          </label>
        ))}
        <div className="admin-form-actions">
          <button className="admin-button admin-button-primary" disabled={pending || uploading}>
            {pending ? '저장 중…' : '저장'}
          </button>
          <button className="admin-button" type="button" disabled={pending} onClick={onClose}>
            취소
          </button>
        </div>
      </form>
    </section>
  );
}
