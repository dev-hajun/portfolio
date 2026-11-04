import files from './document-files.json';
import { hasText } from '../lib/content';

const documents = new Set<string>(files);

export function documentUrl(path?: string | null) {
  return hasText(path) && documents.has(path) ? path : undefined;
}
