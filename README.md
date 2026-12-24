# OG UI

[![npm](https://img.shields.io/npm/v/@og-ui/core?label=%40og-ui%2Fcore)](https://www.npmjs.com/package/@og-ui/core)
[![license](https://img.shields.io/github/license/OmkarLande/og-ui)](LICENSE)
[![docs](https://img.shields.io/badge/docs-ui.ogom.in-black)](https://ui.ogom.in)

One component library, many design themes. Switch between Clean SaaS, Glassmorphism, Liquid glass,
Neumorphism, Claymorphism, Neubrutalism and Aurora by changing one attribute: no component code changes.

```html
<html data-og-theme="glass" data-og-mode="dark">
  <button class="og-button og-button--primary">Save</button>
</html>
```

Docs: https://ui.ogom.in

## How it works

Components never use raw colours or shadows. They read a **theme contract**
(`packages/tokens/src/contract.ts`): semantic colours, three surface materials
(`raised`, `inset`, `overlay`), an effect slot (a `::before` layer for highlights and textures)
and a few "feel" values (radius, border width, press/hover motion). Every theme fills in the
contract. A new theme is one new file in `packages/tokens/src/themes/`; users change nothing.

- `data-og-theme="<name>"` picks the theme, on `<html>` or on any subtree (themes nest).
- `data-og-mode="light" | "dark"` forces a mode; leave it off to follow the OS.
- `--og-accent` re-tints any theme: `<html style="--og-accent: #e11d48">`.
- `data-og-density="compact"` tightens every control and card (default `comfortable`).
- `data-og-backdrop="grid" | "dots" | "grain" | "photo" | "none"` swaps the page background
  (photo reads `--og-backdrop-photo: url(...)`). Leave it off for the theme's own backdrop.
- Six palette colours per theme: `og-badge--1…6` and `og-card--tint-1…6` (full-colour cards in
  Neubrutalism, soft tints elsewhere).
- Respects `prefers-reduced-motion` and `prefers-reduced-transparency` automatically.

### Performance rules

- Zero-runtime CSS: switching themes is one attribute change, no JS per component.
- Only the `overlay` surface may use `backdrop-filter`. Repeated surfaces fake glass with
  translucency + a highlight. The token build warns when a theme breaks this.
- Max two shadow layers per surface. Animations stick to `transform`, colours and opacity.

## Components (60)

- **Actions and display:** button, badge, avatar, card, surface, kbd, status, stat, chip, code block, toolbar
- **Forms:** input, textarea, select, checkbox, radio group, switch, slider, swatches, copy field, dropzone, range, number input, rating, one-time code
- **Overlays:** dialog, drawer, popover, dropdown menu, panel, tooltip, command palette
- **Feedback:** toast, alert, progress, ring, skeleton, empty state
- **Navigation and data:** tabs, accordion, table, pagination, segmented, breadcrumb, stepper, sidebar, sparkline
- **AI and chat:** prompt box, chat message, agent steps
- **Motion and layout:** marquee, ticker, spotlight, beam, bento
- **Pages:** navbar, footer, section, prose, timeline, carousel, frame, hover list, link preview

They're built on native elements (`<dialog>`, `<details>`, the popover API, real form inputs), so
focus trapping, Esc, light dismiss and screen-reader semantics come from the browser. One script
(7 KB gzipped) adds the rest, such as arrow keys, popover placement, table sorting and toasts:

```js
import { initOgUI, ogToast } from '@og-ui/core/og-ui.js';
initOgUI();
ogToast('Invoice sent', { variant: 'success' });
```

Every component's markup is documented at the top of its SCSS file in
`packages/core/src/components/`, and the playground shows them all.

## Packages

| Package | What |
|---|---|
| `@og-ui/tokens` | Theme contract + themes, compiled to CSS variables (`themes.css`, `themes/<name>.css`) and JSON |
| `@og-ui/core` | Framework-free components in SCSS, compiled to `og-ui.css` and `components/<name>.css` |
| `@og-ui/react` | Thin typed React wrappers over the CSS classes, plus `ThemeProvider` and `useToast` |
| `@og-ui/cli` | `npx @og-ui/cli init`, `ogui add button dialog [--react]`, `ogui theme glass`: copies files from a shadcn-compatible registry (`npx shadcn add https://ui.ogom.in/r/button.json` works too) |
| `@og-ui/mcp` | MCP server for coding agents: `list_components`, `get_component`, `list_themes`, `get_theme_tokens`, `add_component` |
| `skills/og-ui` | Agent skill (`SKILL.md`) that teaches coding agents the classes and the theme contract |
| `apps/docs` | The docs site (ui.ogom.in): static export with `/llms.txt`, Docker image for the VPS |
| `apps/playground` | Live theme switcher and a stress test with up to 3,000 components |
| `apps/next-example` | Next.js app router using `@og-ui/react` |

## For coding agents

```bash
claude mcp add --transport http og-ui https://ui.ogom.in/mcp   # hosted, read-only; add via Claude/ChatGPT connectors with the same URL
claude mcp add og-ui -- npx -y @og-ui/mcp   # or any MCP client: command "npx", args ["-y", "@og-ui/mcp"]
npx skills add OmkarLande/og-ui              # installs skills/og-ui/SKILL.md once this repo is on GitHub
```

Agents can also read https://ui.ogom.in/llms.txt and https://ui.ogom.in/llms-full.txt.

## Develop

Needs Node 22+ and pnpm (`corepack enable pnpm`).

```bash
pnpm install
pnpm dev        # builds packages, opens the playground
pnpm build      # builds every package
```

Playground shortcuts: `[` and `]` cycle themes. URL params: `?theme=clay&mode=dark&count=600`.

## Release

Veronica builds and runs `npm stage publish`; a maintainer approves each release on npm with 2FA.

## License

MIT © OmkarLande
