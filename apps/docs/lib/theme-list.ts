import { themes } from '@og-ui/tokens';

export interface ThemeSummary {
  name: string;
  label: string;
  /** The theme's own page colour per mode, as hex for the colour picker. */
  page: { light: string; dark: string };
}

// color.bg is "var(--og-light, #f2f0ef)".
const page = (bg: string) => bg.match(/#[0-9a-f]{6}/i)?.[0] ?? '#808080';

/** What client components need of each theme. Import it on the server and pass it down: the full token data is large. */
export const themeList: ThemeSummary[] = themes.map(({ name, label, modes }) => ({
  name,
  label: label.split(' / ')[0]!,
  page: { light: page(modes.light.color.bg), dark: page(modes.dark.color.bg) },
}));
