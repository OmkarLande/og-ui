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
  },
): () => void;
