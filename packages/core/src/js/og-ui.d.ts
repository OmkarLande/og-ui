/** Start OG UI's behaviours (menus, tabs, sliders, dialogs' data-og-open/close, toasts). Safe to call more than once. */
export function initOgUI(root?: Document | Element): void;

/** Show a notification. Returns a function that dismisses it early. */
export function ogToast(
  title: string,
  options?: {
    description?: string;
    variant?: 'success' | 'warning' | 'danger' | 'accent';
    /** Milliseconds; 0 keeps it until closed. Default 4000. */
    duration?: number;
    /** Optional theme override for the toast element (inherits scoped [data-og-theme] automatically). */
    theme?: string;
    /** Optional mode override for the toast element (inherits scoped [data-og-mode] automatically). */
    mode?: 'light' | 'dark' | 'auto';
    /** Optional triggering element used to resolve scoped theme/mode/density. */
    source?: Element | null;
  },
): () => void;

/** Splits a ticker's text ("₹12,800 paid") into prefix, number and suffix. Used by [data-og-ticker]. */
export function parseTicker(
  text: string,
): { prefix: string; value: number; decimals: number; grouped: boolean; suffix: string } | null;

/** Smoothly animates a ticker element from a numeric start value to a formatted final string. Returns a cancel function. */
export function animateTicker(el: Element, from: number, finalText: string, duration?: number): () => void;

/** Sorts the table by the clicked .og-table__sort button's column; toggles aria-sort ascending/descending. */
export function sortTable(button: Element): void;

/** Hides rows of the table named by data-og-filter that don't contain the input's text (one column with data-og-filter-col). */
export function filterTable(input: HTMLInputElement): void;
