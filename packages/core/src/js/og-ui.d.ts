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
