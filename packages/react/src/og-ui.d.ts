declare module '@og-ui/core/og-ui.js' {
  export function initOgUI(root?: Document | Element): void;
  export function ogToast(
    title: string,
    options?: {
      description?: string;
      variant?: 'success' | 'warning' | 'danger' | 'accent';
      duration?: number;
    },
  ): () => void;
}
