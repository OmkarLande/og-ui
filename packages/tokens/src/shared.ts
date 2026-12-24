/** Small shared values theme files can reuse. Themes are free to ignore them. */

export const fonts = {
  sans: `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,
  apple: `-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, "Segoe UI", sans-serif`,
  rounded: `Nunito, Quicksand, ui-rounded, ui-sans-serif, system-ui, sans-serif`,
  grotesk: `"Space Grotesk", Archivo, ui-sans-serif, system-ui, sans-serif`,
  mono: `"Geist Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,
};

/** Status colours that read well on light and dark backgrounds. */
export const status = {
  light: { success: '#15803d', warning: '#b45309', danger: '#b91c1c' },
  dark: { success: '#22c55e', warning: '#f59e0b', danger: '#fc8181' },
};

/** Lets users re-tint any theme with `--og-accent` while the theme keeps a default. */
export const accent = (fallback: string) => `var(--og-accent, ${fallback})`;
export const accentContrast = (fallback: string) => `var(--og-accent-contrast, ${fallback})`;

/**
 * The page colour, which users can set with `--og-light` (light mode) and `--og-dark` (dark mode).
 * Derive surfaces from it with `mix`, so cards, inputs and overlays follow the chosen colour.
 */
export const lightPage = (fallback: string) => `var(--og-light, ${fallback})`;
export const darkPage = (fallback: string) => `var(--og-dark, ${fallback})`;
export const mix = (a: string, percent: number, b: string) => `color-mix(in oklab, ${a} ${percent}%, ${b})`;

/** No glow. A real shadow value so it can sit in a comma-separated box-shadow list. */
export const noGlow = '0 0 0 transparent';

/** A soft accent glow for dark themes. */
export const accentGlow = (fallback: string, strength = 55) =>
  `0 0 24px -4px color-mix(in oklab, var(--og-accent, ${fallback}) ${strength}%, transparent)`;

/** Default categorical palettes, tuned for contrast on light and dark pages. */
export const palettes = {
  light: ['#2563eb', '#db2777', '#059669', '#d97706', '#7c3aed', '#0891b2'],
  dark: ['#60a5fa', '#f472b6', '#34d399', '#fbbf24', '#a78bfa', '#22d3ee'],
} as const;

/** Default divider: a faint line in the text colour, so it shows on any surface. */
export const divider = 'color-mix(in oklab, var(--og-color-text) 10%, transparent)';

/** Default modal scrim: the page colour over a dark veil, readable in both modes. */
export const scrim = 'color-mix(in oklab, var(--og-color-bg) 35%, rgb(0 0 0 / 0.45))';
