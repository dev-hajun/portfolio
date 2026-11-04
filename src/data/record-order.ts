import type { HistoryRecord, RecordKind } from '../types/portfolio.ts';

export const usesRecordDate = (kind: RecordKind) =>
  kind === 'education' || kind === 'awards' || kind === 'certifications';

// A period may contain an end date on the next line. Only its first date determines order.
function startDate(period?: string | null): number {
  const match = period?.match(/\b(\d{4})(?:\s*[.\-/년]\s*(\d{1,2})(?:\s*[.\-/월]\s*(\d{1,2}))?)?/);
  if (!match) return 0;
  const year = Number(match[1]);
  const month = Number(match[2] ?? 1);
  const day = Number(match[3] ?? 1);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  )
    return 0;
  return year * 10000 + month * 100 + day;
}

export function sortRecordsByDate(records: HistoryRecord[]): HistoryRecord[] {
  return records.sort(
    (a, b) => startDate(b.period) - startDate(a.period) || a.id.localeCompare(b.id),
  );
}
