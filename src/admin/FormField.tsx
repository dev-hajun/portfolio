import type { Field } from './config';

interface FormFieldProps {
  field: Field;
  value: string;
  onChange: (value: string) => void;
}

export function FormField({ field, value, onChange }: FormFieldProps) {
  if (field.type === 'textarea') {
    return (
      <textarea
        rows={field.name === 'period' ? 2 : 5}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={field.max}
        required={field.required}
        placeholder={field.placeholder}
      />
    );
  }
  if (field.type === 'select') {
    return (
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={field.required}
      >
        {field.options?.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    );
  }
  const isNumber = field.type === 'number';
  return (
    <input
      type={isNumber ? 'number' : 'text'}
      min={isNumber ? 0 : undefined}
      max={isNumber ? 1000000 : undefined}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      required={field.required}
      maxLength={field.max}
      placeholder={field.placeholder}
      pattern={field.name === 'slug' ? '[a-z0-9]+(-[a-z0-9]+)*' : undefined}
    />
  );
}
