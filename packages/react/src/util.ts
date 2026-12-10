import { useEffect } from 'react';
import { initOgUI } from '@og-ui/core/og-ui.js';

export type OgPalette = 1 | 2 | 3 | 4 | 5 | 6;
export type OgStatusVariant = 'accent' | 'success' | 'warning' | 'danger';

/** Join class names, skipping falsy ones. */
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ');

/**
 * Start og-ui.js (keyboard for menus and tabs, slider fill, popover placement, toasts).
 * Safe to call from every component: it only wires the document once, and only in the browser.
 */
export function useOgUI() {
  useEffect(() => initOgUI(), []);
}

/** Pages to show, with gaps: 1 … 4 5 [6] 7 8 … 20 */
export function pageList(page: number, count: number, siblings = 1): (number | 'gap')[] {
  const out: (number | 'gap')[] = [1];
  const from = Math.max(2, page - siblings);
  const to = Math.min(count - 1, page + siblings);
  if (from > 2) out.push('gap');
  for (let p = from; p <= to; p++) out.push(p);
  if (to < count - 1) out.push('gap');
  if (count > 1) out.push(count);
  return out;
}
