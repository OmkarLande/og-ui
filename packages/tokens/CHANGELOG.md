# @og-ui/tokens

## 0.3.0

### Minor Changes

- 166045d: Contract 1.1: new `--og-color-accent-text`, the accent as readable text or a line icon in every theme (WCAG AA on all surfaces). It follows `--og-accent`.

## 0.2.2

### Patch Changes

- Add repository, bugs and keywords to the package metadata so the npm pages link to GitHub and show up in npm search.

## 0.2.1

### Patch Changes

- Core: refreshed button, input, tabs, timeline, dialog and other component styles, plus og-ui.js updates; the package now ships only the SCSS it needs. React: components split into per-component modules. CLI registry build and token build tweaks.

## 0.2.0

### Minor Changes

- 0a37d4a: Theme contract frozen at v1.0.0. `CONTRACT_VERSION` is exported and written to `themes.json` (`contractVersion`) and the `themes.css` header. `color.border` (unused, and `transparent` in clay and neumorphism) is renamed `color.divider`, a hairline every theme must keep visible, and `color.scrim` is new for the modal backdrop; both have defaults in `shared.ts`. Core reads `--og-color-divider` for table, accordion and menu separators and `--og-color-scrim` for `dialog::backdrop` instead of hard-coded mixes. Every token now has a doc comment; the reference is docs/theme-contract.md. A snapshot test fails if a theme stops emitting a variable.

### Patch Changes

- Core: opt-in table column sorting (`.og-table__sort` buttons with `aria-sort`) and per-column search (`data-og-filter`, `data-og-filter-col`), exported as `sortTable` and `filterTable`; a themed select dropdown where `appearance: base-select` is supported; switch, slider, checkbox and radio follow `data-og-density`; dialog spacing, title alignment and a blurred backdrop; alert and toast follow the active theme. MCP: server title, website and icons. Every package now ships a README, with OmkarLande as author.

## 0.1.0

### Minor Changes

- 917c4ed: First beta: seven themes contrast-checked to WCAG 2.2 AA, 21 keyboard-tested components, React wrappers, a shadcn-compatible CLI and registry, and an MCP server for coding agents.
