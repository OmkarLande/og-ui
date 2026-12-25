# @og-ui/react

## 0.7.2

### Patch Changes

- 7f5f013: The one-time code takes digits only: typed letters are refused and a pasted "G-123456" becomes 123456. For codes with letters, set `inputmode="text"`. The React component also turns off spellcheck.
- Updated dependencies [7f5f013]
  - @og-ui/core@0.8.1

## 0.7.1

### Patch Changes

- Updated dependencies [dd3acb4]
- Updated dependencies [964243a]
  - @og-ui/core@0.8.0

## 0.7.0

### Minor Changes

- ed5ee2d: New components for AI apps: a prompt box (`og-prompt`), chat messages (`og-message`), agent steps with approval (`og-steps`), and a sidebar (`og-sidebar`) that collapses to icons and becomes a drawer on small screens. An `og-code-block` inside `og-prose` now keeps its own look.
- 4b22cf8: Six new components: range (two handles, with an optional histogram), number input (minus and plus buttons), rating (choose, or show a fraction), one-time code, progress ring and sparkline.
- a7d5b7f: `OgThemeProvider` takes `lightColor` and `darkColor`, and `useOgTheme()` returns `setLightColor` and `setDarkColor`, to choose the page colour for each mode.

### Patch Changes

- 92dffb9: Smaller stylesheet and behaviour script, with the same classes, attributes, events and exports. The docs now give the script's real size: about 7 KB gzipped, not 3 KB.
- e78d2d8: Bug fixes.
  
  - The built `@og-ui/react` starts with `"use client"` again, so Next.js server components can import it.
  - `OgCommand` calls `onSelect` once on Enter, moves one option per arrow key and finds items by `keywords`.
  - `OgDropzone` calls `onFiles` once per drop.
  - `OgCopyField` unmasks the value when it is revealed.
  - Copy buttons also copy on pages without HTTPS, and are not marked copied when nothing was copied.
  - `.og-bento` picks its columns from its own width, so it no longer keeps four in a narrow container.
- Updated dependencies [ed5ee2d]
- Updated dependencies [92dffb9]
- Updated dependencies [4b22cf8]
- Updated dependencies [e78d2d8]
  - @og-ui/core@0.7.0

## 0.6.0

### Minor Changes

- 822aa48: New toolbar, swatches and panel. Buttons show `aria-pressed`. Tooltips open on the left or right, can show a shortcut, hide while their button's popup is open and no longer stay after a tap. Menu items can have a shortcut, a tick and a heading.

### Patch Changes

- Updated dependencies [822aa48]
  - @og-ui/core@0.6.0

## 0.5.1

### Patch Changes

- Add repository, bugs and keywords to the package metadata so the npm pages link to GitHub and show up in npm search.
- Updated dependencies
  - @og-ui/core@0.5.1

## 0.5.0

### Minor Changes

- Core: refreshed button, input, tabs, timeline, dialog and other component styles, plus og-ui.js updates; the package now ships only the SCSS it needs. React: components split into per-component modules. CLI registry build and token build tweaks.

### Patch Changes

- Updated dependencies
  - @og-ui/core@0.5.0

## 0.4.0

### Minor Changes

- Add 11 application & dashboard components (status, animated stat, chip, segmented, breadcrumb, command palette, copy-field, code-block, empty-state, dropzone, stepper) across CSS, vanilla JS behaviours, React wrappers, CLI registry and MCP.

### Patch Changes

- Updated dependencies
  - @og-ui/core@0.4.0

## 0.3.1

### Patch Changes

- 7b8143c: Fix hydration warnings in Next.js: Timeline, HoverList, Carousel and LinkPreview now carry suppressHydrationWarning, because og-ui.js adds data-og-*-ready attributes and progress variables to them after load.

## 0.3.0

### Minor Changes

- 5143f35: Add site components: navbar, footer, section header, prose (with og-link), timeline, carousel and frame. Carousel gets prev/next, dots and optional autoplay in og-ui.js. React gets Navbar, Footer, Section, Prose, TextLink, Timeline, Carousel and Frame. The accent-as-text mix is now contrast-checked in every theme.

### Patch Changes

- Updated dependencies [5143f35]
  - @og-ui/core@0.3.0

## 0.2.0

### Minor Changes

- 8ea82b9: Six new components and a button variant, all reading the theme contract and resting under `prefers-reduced-motion`: Marquee (pauses on hover, focus and a `data-og-pause` button), Number ticker (counts up once to the figure in the markup), Spotlight (a pointer light, mouse and pen only), Border beam, Bento grid and Kbd, plus `og-button--shine`. og-ui.js adds the spotlight, ticker and pause behaviours and exports `parseTicker`. React: `Marquee`, `Ticker`, `Kbd`, `Bento`, `BentoItem`, and `shine`, `spotlight` and `beam` props on `Button` and `Card`. The registry and the CLI ship the new items.

### Patch Changes

- Core: opt-in table column sorting (`.og-table__sort` buttons with `aria-sort`) and per-column search (`data-og-filter`, `data-og-filter-col`), exported as `sortTable` and `filterTable`; a themed select dropdown where `appearance: base-select` is supported; switch, slider, checkbox and radio follow `data-og-density`; dialog spacing, title alignment and a blurred backdrop; alert and toast follow the active theme. MCP: server title, website and icons. Every package now ships a README, with OmkarLande as author.
- Updated dependencies [0a37d4a]
- Updated dependencies
- Updated dependencies [8ea82b9]
  - @og-ui/core@0.2.0

## 0.1.0

### Minor Changes

- 917c4ed: First beta: seven themes contrast-checked to WCAG 2.2 AA, 21 keyboard-tested components, React wrappers, a shadcn-compatible CLI and registry, and an MCP server for coding agents.

### Patch Changes

- Updated dependencies [917c4ed]
  - @og-ui/core@0.1.0
