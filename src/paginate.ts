/** Pagination. Ported from workers-lab `core/paginate.ts`; the D1 query helper stays app-side,
 * the package ships pure pagination over arrays plus the « / » keyboard.
 */
import type { Btn } from './keyboard';

export interface Page<T> {
  page: number;
  size: number;
  offset: number;
  rows: T[];
  hasMore: boolean;
}

/** Offset pagination over an array (or any already-fetched list). */
export function paginateRows<T>(rows: readonly T[], { page = 0, size = 10 } = {}): Page<T> {
  const p = Math.max(0, Math.floor(page));
  const offset = p * size;
  const slice = rows.slice(offset, offset + size + 1);
  const hasMore = slice.length > size;
  return { page: p, size, offset, rows: hasMore ? slice.slice(0, size) : slice, hasMore };
}

/** « / » buttons whose data is `<prefix><page>`. */
export function paginationKeyboard(prefix: string, { page, hasMore }: { page: number; hasMore: boolean }, labels = { prev: '«', next: '»' }): Btn[][] {
  const row: Btn[] = [];
  if (page > 0) row.push({ text: labels.prev, data: `${prefix}${page - 1}` });
  if (hasMore) row.push({ text: labels.next, data: `${prefix}${page + 1}` });
  return row.length ? [row] : [];
}
