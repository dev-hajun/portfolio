import type { Organizations } from '../types/portfolio';
import { hasText, joinText } from './content';

export function organizationFacts(organizations?: Organizations | null) {
  return [
    { label: '주최', value: joinText(organizations?.host) },
    { label: '주관', value: joinText(organizations?.organizer) },
    { label: '후원', value: joinText(organizations?.sponsors) },
    { label: '지원', value: joinText(organizations?.supporters) },
  ].filter((fact) => hasText(fact.value));
}
