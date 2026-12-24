# @og-ui/tokens

Theme contract (`v1.2.0`) and built-in design themes for [OG UI](https://ui.ogom.in), compiled to CSS custom properties and JSON.

Switch between seven distinct design systems with one HTML attribute and zero component code changes.

## Install

```bash
npm install @og-ui/tokens
```

## Usage

### Load all themes

```js
import '@og-ui/tokens/themes.css';
```

### Load a single theme

```js
import '@og-ui/tokens/themes/glass.css';
```

Available theme files:

- `clean` — Clean SaaS (default)
- `glass` — Glassmorphism 2.0
- `liquid-glass` — Liquid glass
- `neumorphism` — Neumorphism / Soft UI
- `clay` — Claymorphism
- `brutal` — Neubrutalism
- `aurora` — Aurora

### Switch themes, modes, and density

```html
<html data-og-theme="clay" data-og-mode="dark" data-og-density="compact" style="--og-accent: #e11d48">
```

- `data-og-theme="<name>"`: Applies a theme to `<html>` or any subtree (themes nest).
- `data-og-mode="light" | "dark"`: Forces a colour mode; omit to follow `prefers-color-scheme`.
- `data-og-density="comfortable" | "compact"`: Controls spacing and control heights.
- `--og-accent` / `--og-accent-contrast`: Re-tints any theme with your brand colour.
- `--og-light` / `--og-dark`: Your own page colour for light and dark mode. Surfaces follow it; keep `--og-light` light and `--og-dark` dark so text stays readable.

## Exports

| Export | Description |
|---|---|
| `@og-ui/tokens` | JS/TS exports: `themes`, `defineTheme`, `CONTRACT_VERSION`, `SURFACES` |
| `@og-ui/tokens/themes.css` | All 7 built-in themes + light/dark/density/reduced-motion rules |
| `@og-ui/tokens/themes/<name>.css` | Standalone stylesheet for a single theme |
| `@og-ui/tokens/themes/<name>.scoped.css` | Scoped stylesheet (`[data-og-theme="<name>"]` only) |
| `@og-ui/tokens/themes.json` | Resolved token JSON for generators (React Native, Flutter, Compose) |

## Write a custom theme

```ts
import { defineTheme } from '@og-ui/tokens';

export const myTheme = defineTheme({
  name: 'paper',
  label: 'Paper',
  description: 'Cream paper, ink outlines, no shadows.',
  feel: { /* radii, borderWidth, fonts, motion */ },
  modes: {
    light: { color: { /* ... */ }, surface: { /* raised, inset, overlay */ }, effect: { glow: '0 0 0 transparent' } },
    dark: { /* ... */ },
  },
});
```

## Documentation

- [Theming Guide](https://ui.ogom.in/docs/theming/)
- [Theme Contract v1.0](https://ui.ogom.in/docs/theming/contract/)

## Author

OmkarLande

## License

MIT © OmkarLande
