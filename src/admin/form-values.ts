import type { AdminItem, Field } from './config';

export function initialFormValues(
  fields: Field[],
  item: AdminItem | null,
  nextOrder: number,
): Record<string, string> {
  const data = item as unknown as Record<string, unknown> | null;
  return Object.fromEntries(
    fields.map((field) => {
      const value = data?.[field.name];
      if (Array.isArray(value)) {
        return [field.name, value.join(', ')];
      }
      if (value != null) {
        return [field.name, String(value)];
      }
      if (field.type === 'number') {
        return [field.name, String(nextOrder)];
      }
      if (field.type === 'select') {
        return [field.name, field.options?.[0] ?? ''];
      }
      return [field.name, ''];
    }),
  );
}

export function formPayload(
  fields: Field[],
  values: Record<string, string>,
): Record<string, unknown> {
  const payload: Record<string, unknown> = { ...values };
  for (const field of fields) {
    if (field.type === 'number') {
      payload[field.name] = Number(values[field.name]);
    }
    if (field.type === 'tags') {
      payload[field.name] = values[field.name]
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean);
    }
  }
  return payload;
}
