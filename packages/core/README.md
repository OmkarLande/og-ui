# @og-ui/core

Framework-free UI components in SCSS/CSS plus a behaviour script of about 7 KB gzipped for [OG UI](https://ui.ogom.in). Every component reads `--og-*` variables from `@og-ui/tokens`, so one markup works across all seven themes.

## Install

```bash
npm install @og-ui/core @og-ui/tokens
```

## Quick start

```js
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { initOgUI, ogToast } from '@og-ui/core/og-ui.js';

initOgUI();
ogToast('Invoice sent', { variant: 'success', description: 'Acme Ltd will get it in a minute.' });
```

Or in plain HTML via CDN:

```html
<!doctype html>
<html lang="en" data-og-theme="glass">
  <head>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@og-ui/tokens/dist/themes.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@og-ui/core/dist/og-ui.css" />
  </head>
  <body>
    <button class="og-button og-button--primary">Save changes</button>
    <script type="module">
      import { initOgUI } from 'https://cdn.jsdelivr.net/npm/@og-ui/core/dist/og-ui.js';
      initOgUI();
    </script>
  </body>
</html>
```

Works seamlessly with **HTML, React, Vue, Angular, Svelte, and Astro**.

## Exports

| Export | Description |
|---|---|
| `@og-ui/core/og-ui.css` | Base styles + all component styles (compressed) |
| `@og-ui/core/og-ui.min.css` | The same file as `og-ui.css` |
| `@og-ui/core/base.css` | Page background, backdrop (`grid`, `dots`, `grain`, `photo`), box-sizing |
| `@og-ui/core/components/<name>.css` | Individual component stylesheet |
| `@og-ui/core/scss/*` | Raw SCSS source files |
| `@og-ui/core/og-ui.js` | Behaviour script (`initOgUI`, `ogToast`, `sortTable`, `filterTable`, `animateTicker`, `parseTicker`) + TypeScript declarations |

## Components (60)

- **Actions & display:** `button`, `badge`, `avatar`, `card`, `surface`, `kbd`, `status`, `stat`, `chip`, `code-block`, `toolbar`
- **Forms:** `input`, `select`, `checkbox` (includes radio), `switch`, `slider`, `swatches`, `copy-field`, `dropzone`, `range`, `number-input`, `rating`, `otp`
- **Overlays:** `dialog` (includes drawer), `popover` (includes dropdown menu), `panel`, `tooltip`, `command`
- **Feedback:** `toast`, `alert`, `progress`, `ring`, `skeleton`, `empty-state`
- **Navigation & data:** `tabs`, `accordion`, `table`, `pagination`, `segmented`, `breadcrumb`, `stepper`, `sidebar`, `sparkline`
- **AI & chat:** `prompt`, `message`, `steps`
- **Motion & layout:** `marquee`, `ticker`, `spotlight`, `beam`, `bento`
- **Site & pages:** `navbar`, `footer`, `section`, `prose`, `timeline`, `carousel`, `frame`, `hover-list`, `link-preview`

## Behaviours (`og-ui.js`)

- `initOgUI(root?)`: Wires `data-og-open` / `data-og-close` dialogs & drawers, command palettes (`[data-og-command]`, `Ctrl/⌘+K`), popover placement, WAI-ARIA menu, tab & segmented (`[data-og-segmented]`) keyboard navigation, copy/reveal buttons (`data-og-copy`, `data-og-reveal`), dropzones (`data-og-dropzone`), range slider track fill, two-handle ranges (`.og-range`), number input buttons (`data-og-step`), codes pasted into `.og-otp`, spotlight pointer tracking, intersection-observed tickers, pause toggles (`data-og-pause`), Enter to send in `og-prompt` (with `og-stop` while busy), collapsing `og-sidebar` (`data-og-sidebar-toggle`), and focus after a choice in `og-steps`.
- `ogToast(title, { description?, variant?, duration?, theme?, mode?, source? })`: Shows an accessible notification in a polite `aria-live` region (or `role="alert"` for `danger`) and returns a dismiss function.
- Table sorting and search (opt-in per column): a `<button class="og-table__sort">` inside `<th aria-sort="none">` sorts that column, ascending then descending, and keeps `aria-sort` in step. An `<input data-og-filter="table-id">` hides rows that don't contain its text; add `data-og-filter-col="1"` to search one column. `sortTable(button)` and `filterTable(input)` are exported for manual use.

```html
<input class="og-input" type="search" aria-label="Search clients" data-og-filter="invoices" data-og-filter-col="0" />
<div class="og-table-wrap">
  <table class="og-table" id="invoices">
    <thead>
      <tr>
        <th aria-sort="none"><button class="og-table__sort">Client</button></th>
        <th class="og-table__num" aria-sort="none"><button class="og-table__sort">Amount</button></th>
      </tr>
    </thead>
    <tbody>…</tbody>
  </table>
</div>
```

## Use with AI coding agents

Connect the MCP server (`npx -y @og-ui/mcp`) and the OG UI skill to Claude Code, Cursor, VS Code, Codex or Gemini CLI with one command: see [ui.ogom.in/#connect](https://ui.ogom.in/#connect).

## Documentation

- [Component Docs](https://ui.ogom.in/docs/components/button/)
- [Installation Guide](https://ui.ogom.in/docs/installation/)

## Author

OmkarLande

## License

MIT © OmkarLande
