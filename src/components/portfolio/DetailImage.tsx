export interface DetailImageProps {
  src?: string | null;
  alt: string;
  format: 'a4' | 'landscape';
}

export function DetailImage({ src, alt, format }: DetailImageProps) {
  if (!hasText(src)) return null;
  return (
    <figure className={`detail-image detail-image--${format}`} data-reveal>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}
import { hasText } from '../../lib/content';
