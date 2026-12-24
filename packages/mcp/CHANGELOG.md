# @og-ui/mcp

## 0.4.0

### Minor Changes

- 4b22cf8: Six new components: range (two handles, with an optional histogram), number input (minus and plus buttons), rating (choose, or show a fraction), one-time code, progress ring and sparkline.

### Patch Changes

- 92dffb9: Smaller stylesheet and behaviour script, with the same classes, attributes, events and exports. The docs now give the script's real size: about 7 KB gzipped, not 3 KB.
- Updated dependencies [ed5ee2d]
- Updated dependencies [92dffb9]
- Updated dependencies [4b22cf8]
  - @og-ui/cli@0.6.0

## 0.3.2

### Patch Changes

- Updated dependencies [822aa48]
  - @og-ui/cli@0.5.0

## 0.3.1

### Patch Changes

- Add repository, bugs and keywords to the package metadata so the npm pages link to GitHub and show up in npm search.
- Updated dependencies
  - @og-ui/cli@0.4.2

## 0.3.0

### Minor Changes

- Ship the OG UI agent skill (`skills/og-ui`) inside the package, copied at build and pack time.

## 0.2.0

### Minor Changes

- Hosted remote MCP at https://ui.ogom.in/mcp (Streamable HTTP, stateless, read-only): add it as a custom connector in Claude or ChatGPT with no install. `add_component` stays stdio-only. New `og-ui-mcp` HTTP entry (`src/http.js`) and `start` script.

## 0.1.4

### Patch Changes

- Add 11 application & dashboard components (status, animated stat, chip, segmented, breadcrumb, command palette, copy-field, code-block, empty-state, dropzone, stepper) across CSS, vanilla JS behaviours, React wrappers, CLI registry and MCP.
- Updated dependencies
  - @og-ui/cli@0.4.0

## 0.1.3

### Patch Changes

- Updated dependencies [5143f35]
  - @og-ui/cli@0.3.0

## 0.1.2

### Patch Changes

- Core: opt-in table column sorting (`.og-table__sort` buttons with `aria-sort`) and per-column search (`data-og-filter`, `data-og-filter-col`), exported as `sortTable` and `filterTable`; a themed select dropdown where `appearance: base-select` is supported; switch, slider, checkbox and radio follow `data-og-density`; dialog spacing, title alignment and a blurred backdrop; alert and toast follow the active theme. MCP: server title, website and icons. Every package now ships a README, with OmkarLande as author.
- Updated dependencies
- Updated dependencies [8ea82b9]
  - @og-ui/cli@0.2.0

## 0.1.1

### Patch Changes

- fb8438c: The server reports its real package version to MCP clients instead of 0.0.1.
- Updated dependencies [f8bb0e2]
  - @og-ui/cli@0.1.1

## 0.1.0

### Minor Changes

- 917c4ed: First beta: seven themes contrast-checked to WCAG 2.2 AA, 21 keyboard-tested components, React wrappers, a shadcn-compatible CLI and registry, and an MCP server for coding agents.

### Patch Changes

- Updated dependencies [917c4ed]
  - @og-ui/cli@0.1.0
