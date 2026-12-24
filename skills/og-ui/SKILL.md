---
name: og-ui
description: Build web UIs with OG UI, a CSS component library whose og-* classes read one theme contract so the same markup renders in seven design themes (clean, glass, liquid-glass, neumorphism, clay, brutal, aurora). Use when a project uses @og-ui/core, @og-ui/react, @og-ui/tokens or og-ui/index.css, when markup has og-* classes or data-og-theme, or when the user asks for OG UI components, themes, glassmorphism/neumorphism/claymorphism/brutalism looks from one codebase, or a themeable component set.
---

# Building with OG UI

OG UI is plain CSS classes (`og-button`, `og-card`, …) plus a 7 KB script. Every class reads
`--og-*` CSS variables from a **theme contract**, so changing `data-og-theme` restyles everything
with no markup change. Your job: write the documented markup, and style anything custom through
the contract's variables only.

## 1. Set up (once per project)

Pick what the project already uses; don't mix.

```bash
npx @og-ui/cli init --theme glass      # copies og-ui/theme.css, base.css, themes/glass.css, og-ui/index.css
npx @og-ui/cli add button dialog tabs  # component CSS; add --react for React source
```

Then import `og-ui/index.css` once. Or from npm:

```js
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { initOgUI } from '@og-ui/core/og-ui.js';
initOgUI(); // menus, tabs, sliders, data-og-open/close, toasts, tooltips' Esc
```

React: `npm i @og-ui/react` and wrap the app in `<ThemeProvider theme="glass">`. The components
(`Button`, `Dialog`, `Tabs`, …) are thin wrappers over the same classes and are safe to render on
the server.

Theme, mode and density are attributes on `<html>` or on any element (themes nest):

```html
<html data-og-theme="glass" data-og-mode="dark" data-og-density="compact">
```

`data-og-mode` left out follows the OS. `--og-accent: #0ea5e9` re-tints every theme.

## 2. Rules

1. **Use the documented markup and classes as written.** Native elements carry the behaviour:
   `<dialog>` for dialogs and drawers, the `popover` attribute for popovers and menus, `<details>`
   for accordions, real `<input>`, `<select>` and `<progress>`. Don't rebuild them with divs.
2. **Never write raw colours, shadows, radii or fonts** in components or page CSS. Read the
   contract: `var(--og-color-text)`, `var(--og-surface-raised-shadow)`, `var(--og-radius-control)`.
   A raw value breaks six of the seven themes.
3. **Custom components sit on a surface:** `og-surface` (raised), `og-surface og-surface--inset`,
   `og-surface og-surface--overlay`, or the same variables (`--og-surface-<name>-fill`,
   `-border`, `-shadow`).
4. **Motion:** animate transform, opacity and colour only, with `var(--og-motion-duration)` and
   `var(--og-easing)`; they already turn off under `prefers-reduced-motion`.
5. **Only overlays blur.** No `backdrop-filter` on repeated elements; at most two shadow layers.
6. **Accessibility:** a visible label for every input (`og-field` + `og-label`), `aria-label` on
   icon buttons and on tooltip triggers (the tooltip itself is decorative), `role="alert"` only
   for urgent errors, a `legend` for radio groups, `aria-describedby` linking errors to fields.

## 3. Class reference

| Component | Markup core | Variants and parts |
|---|---|---|
| Button | `<button class="og-button">` | `--primary --ghost --danger`, `--sm --lg`, `--icon`, `--block`, `--shine` (one call to action a page) |
| Badge | `<span class="og-badge og-badge--success">` | `--accent --success --warning --danger`, palette `--1`…`--6`, `--solid` (with `--accent`) |
| Avatar | `<span class="og-avatar og-avatar--2" role="img" aria-label="Name">AB</span>` | `--sm --lg`, `--1`…`--6`, `og-avatar-group` |
| Card | `<article class="og-card">` | `__header __title __description __body __footer`, `--tint-1`…`--tint-6` |
| Kbd | `<kbd class="og-kbd">Ctrl</kbd>` | |
| Status | `<span class="og-status og-status--success"><span class="og-status__dot"></span><span class="og-status__label">…</span></span>` | `--accent --success --warning --danger --pulse --pill` |
| Stat | `<article class="og-stat"><div class="og-stat__head">…</div><div class="og-stat__value"><span class="og-ticker" data-og-ticker>…</span></div></article>` | `__label __icon __meta __delta` (`--up --down`), `--tint-1`…`--tint-6`, `og-spotlight`, `og-beam` |
| Chip | `<a class="og-chip og-chip--1" href>…</a>` | `__dot __icon __count __remove`, `--accent --success --warning --danger`, `--1`…`--6`, `--active` |
| Code block | `<div class="og-code-block"><header class="og-code-block__header">…</header><pre class="og-code-block__pre"><code>…</code></pre></div>` | `__title __lang __copy` (`data-og-copy`), `--terminal --wrap` |
| Input | `<label class="og-field"><span class="og-label">…</span><input class="og-input"></label>` | `og-hint`, `aria-invalid="true"`, `og-input--multiline` on `<textarea>` |
| Select | `<span class="og-select"><select>…</select></span>` | inside `og-field` |
| Checkbox, radio | `<label class="og-check"><input type="checkbox" class="og-checkbox"> …</label>` | `og-radio`, `<fieldset class="og-radio-group">` (+`--row`) |
| Switch | `<input type="checkbox" role="switch" class="og-switch">` | inside `og-check` |
| Slider | `<input type="range" class="og-slider">` | |
| Range | `<div class="og-range" role="group" aria-labelledby>` + two `<input type="range" class="og-range__input" aria-label>`, low then high, same `min max step` | `__histogram` (`aria-hidden`) with `<span class="og-range__bar" style="height: 40%">`; `__values` with `data-og-range-value` spans |
| Number input | `<div class="og-number-input"><button type="button" class="og-number-input__button" data-og-step="-1" tabindex="-1" aria-label="Fewer seats"></button><input type="number" class="og-number-input__field" min max>…` + the same button with `data-og-step="1"` | a quantity; for process steps use Stepper |
| Rating | `<fieldset class="og-rating"><legend class="og-label">` + five `<input type="radio" class="og-rating__star" name value aria-label="1 star">` | read only: `<span class="og-rating og-rating--display" role="img" aria-label="4.3 out of 5 stars" style="--og-rating: 4.3">` |
| One-time code | `<div class="og-otp"><input class="og-otp__input" inputmode="numeric" autocomplete="one-time-code" maxlength="6">` + six `<span class="og-otp__box" aria-hidden="true">` | one input, never one per digit |
| Copy field | `<div class="og-copy-field"><code class="og-copy-field__value">…</code><div class="og-copy-field__actions">…</div></div>` | `--secret`, `data-masked`, `__button` with `data-og-copy` / `data-og-reveal` |
| Dropzone | `<label class="og-dropzone" data-og-dropzone><input type="file" class="og-dropzone__input">…</label>` | `__icon __title __description __hint`, `data-dragging` |
| Dialog | `<dialog class="og-dialog" aria-labelledby>` | `__header __title __description __close __body __footer`; `og-drawer` (+`--left --bottom`); open with `data-og-open="<id>"`, close with `data-og-close` |
| Command | `<dialog class="og-dialog og-command" data-og-command aria-label>` | `__search __input __list __group __heading __item __label __meta __shortcut __empty __footer`; `data-og-command-hotkey="k"` |
| Popover | `<button popovertarget="p">` + `<div popover id="p" class="og-popover">` | |
| Menu | `<div popover class="og-popover og-menu" role="menu" aria-label>` | `og-menu__item` (`role="menuitem"`, `--danger`), `og-menu__separator`, `__shortcut`, `__heading`, `role="menuitemcheckbox\|menuitemradio"` with `aria-checked`; trigger gets `aria-haspopup="menu"` |
| Tooltip | `<span class="og-tooltip" data-tip="Copy link"><button aria-label="Copy link">` | `data-tip-side="bottom\|left\|right"`, `data-tip-keys="Ctrl+C"` |
| Toast | `ogToast('Saved', { variant: 'success', description })` | `useToast()` in React |
| Alert | `<div class="og-alert og-alert--warning" role="status">` | `__title __description` |
| Progress | `<progress class="og-progress" value="40" max="100" aria-label>` | no `value` = indeterminate |
| Progress ring | `<div class="og-ring" role="progressbar" aria-valuenow="72" aria-label style="--og-ring: 72">72%</div>` | `role="meter"` for a level; `--sm --lg`, `--success --warning --danger`; `--og-ring` is 0–100 |
| Skeleton | `<div class="og-skeleton">` | `--text --circle`; `aria-busy` on the loading region |
| Empty state | `<div class="og-empty-state"><h3 class="og-empty-state__title">…</h3></div>` | `__icon __description __actions`, `--compact` |
| Tabs | `<div class="og-tabs" data-og-tabs>` | `__list` (`role="tablist"`), `__tab` (`role="tab"`, roving `tabindex`), `__panel` (`role="tabpanel"`, `tabindex="0"`) |
| Toolbar | `<div class="og-toolbar" role="toolbar" aria-label>` + ghost icon buttons | `aria-orientation="vertical"`, `__separator`; toggles use `aria-pressed` |
| Swatches | `<div class="og-swatches" role="radiogroup" aria-label>` | `<input type="radio" class="og-swatches__item" aria-label="Slate" style="--og-swatch: #1f2a24">` |
| Panel | `<aside class="og-panel" id aria-labelledby hidden>` | `__header __title __close __body __footer`, `--left`; open with `data-og-open`, close with `data-og-close`; not modal |
| Segmented | `<div class="og-segmented" role="radiogroup" aria-label data-og-segmented>` | `--sm`, `__item` (`role="radio"`, `aria-checked`), `__count` |
| Breadcrumb | `<nav class="og-breadcrumb" aria-label="Breadcrumb"><ol class="og-breadcrumb__list">` | `__item __link __sep`, `aria-current="page"` |
| Stepper | `<ol class="og-stepper" aria-label><li class="og-stepper__item" data-status="complete">` | `--vertical`, `__trigger __marker __content __title __meta`, `data-status="complete\|current\|error\|pending"` |
| Sidebar | `<nav class="og-sidebar" id="nav" popover aria-label="Workspace">` + `<button class="og-button og-button--icon og-sidebar__trigger" popovertarget="nav" aria-label="Open menu">` | `__header __brand __toggle` (`data-og-sidebar-toggle`, `aria-expanded`), `__body`, `__group` (`<details>` to collapse, or `<div>`), `__heading __list __link` (`aria-current="page"`), `__icon __label`, `og-badge og-sidebar__count`; `data-collapsed` = icons only; a drawer below 48rem |
| Prompt box | `<form class="og-prompt"><textarea class="og-prompt__input" rows="1" aria-label enterkeyhint="send"></textarea><div class="og-prompt__tools">…<button type="submit" class="og-button og-button--primary og-button--icon og-prompt__send"><span>Send</span><span>Stop</span></button></div></form>` | `__attachments` (chips); listen for `submit`; while answering set `data-busy` and listen for `og-stop` |
| Chat message | `<div class="og-message-list" role="log" aria-label>` + `<article class="og-message" aria-label="Assistant"><div class="og-message__main"><div class="og-message__body og-prose">` | `--user`, `__header __name __time __actions`, `__copy` (`data-og-copy="source text"`); thinking = `og-status og-status--pulse` with `role="status"`; writing = `aria-busy="true"` on the body |
| Agent steps | `<ol class="og-steps" aria-label aria-live="polite"><li class="og-steps__item" data-status="running"><div class="og-steps__row" aria-atomic="true">` | `data-status="done\|running\|waiting\|failed"`, `__title`, `__state` (the state in words), `<details>` + `<summary class="og-steps__row">` + `__detail`, `__actions` on a waiting step with `tabindex="-1"`; for fixed stages use the stepper |
| Sparkline | `<svg class="og-sparkline" viewBox="0 12 5 19" preserveAspectRatio="none" role="img" aria-label="Signups: up from 12 to 31"><polyline class="og-sparkline__line" points="0,12 1,18 …"><path class="og-sparkline__end" d="M5 31h0"></svg>` | points are raw `index,value`; `viewBox="0 lowest last-index highest-minus-lowest"`; `--block`, `--success --warning --danger` |
| Accordion | `<div class="og-accordion"><details name="g"><summary>` | `og-accordion__content`; same `name` = one open |
| Table | `<div class="og-table-wrap"><table class="og-table">` | `og-table__num` for numbers |
| Pagination | `<nav class="og-pagination" aria-label="Pagination">` | `__item` (`aria-current="page"`, `aria-disabled="true"`), `__gap` |
| Bento grid | `<div class="og-bento">` + `og-card og-bento__item` | `__item--wide --tall --large`; tiles in reading order |
| Marquee | `<div class="og-marquee" id="m">` + two `<ul class="og-marquee__track">`, the second `aria-hidden="true"` | `--reverse --vertical`, `--og-marquee-duration`; a pause button `data-og-pause="m"` |
| Number ticker | `<span class="og-ticker" data-og-ticker>₹12,800</span>` | write the final figure; `data-og-ticker-from` |
| Spotlight | add `og-spotlight` to a card or any surface | `--og-spot-size`; decoration only |
| Border beam | add `og-beam` to one card a page | `--og-beam-duration`; decoration only |
| Navbar | `<header class="og-navbar"><a class="og-navbar__brand">` + `<nav class="og-navbar__links" aria-label="Primary">` | `__link` (`aria-current="page"`), `__actions`, `__toggle` (`data-og-open` an `og-drawer` below 48rem), `--sticky` |
| Footer | `<footer class="og-footer">` + `og-footer__brand`, `<nav class="og-footer__group" aria-label>` | `__heading`, `__link`, `__legal` |
| Section header | `<section class="og-section" aria-labelledby>` + `og-section__header` | `__eyebrow __title __lead`; `--hero --center --glow` |
| Prose, link | `<article class="og-prose">` styles bare h1–h4, p, lists, blockquote, code | `<a class="og-link">` for a themed text link |
| Timeline | `<ol class="og-timeline"><li class="og-timeline__item">` | `__marker` (aria-hidden), `__time`, `__title`, `__body` |
| Carousel | `<div class="og-carousel" data-og-carousel role="region" aria-roledescription="carousel" aria-label>` | `__track` (a `div`, `tabindex="0"`), `__slide` (`role="group"`), `__controls`, `__dots`/`__dot`; `data-og-carousel-prev/next`, `data-og-autoplay`, `data-og-carousel-pause`; `--peek` |
| Frame | `<figure class="og-frame"><img width height alt>` | `--browser`, `--phone`; `<a class="og-frame">` lifts and zooms on hover |
| Hover image list | `<div class="og-hover-list" data-og-hover-list><ul class="og-hover-list__items"><li class="og-hover-list__item"><a class="og-hover-list__link">` + `<figure class="og-hover-list__preview" aria-hidden="true"><img alt="">` | `__main __title __tags __cta`; the preview follows the pointer, sits beside the focused row for the keyboard, and is a thumbnail on touch |
| Link preview | `<a class="og-link og-link-preview" href>Text<span class="og-link-preview__card" aria-hidden="true"><img alt="" width height></span></a>` | a picture opens above the link on hover and focus; decoration, so the link text must make sense alone; `--og-lp-width` |

For the full markup of a component, its keyboard behaviour and React props, use the OG UI MCP
server's `get_component` tool if it's connected, or read https://ui.ogom.in/llms-full.txt.

## 4. Tools

- **MCP server** (`npx -y @og-ui/mcp`): `list_components`, `get_component`, `list_themes`,
  `get_theme_tokens`, `add_component`. Prefer `add_component` to writing component CSS by hand.
- **CLI**: `npx @og-ui/cli list | add | theme | init`. Files the user changed are kept unless
  `--overwrite`.
- **In the OG UI repo itself**: `pnpm --filter @og-ui/tokens contrast` (WCAG check of every theme),
  `pnpm test` (axe and keyboard tests), `pnpm test:perf`.

## 5. Writing a new theme

A theme is one file in `packages/tokens/src/themes/` made with `defineTheme({...})`, which type-
checks it against the contract (colour roles, three surfaces, glow, feel). Add it to
`themes/index.ts`, run `pnpm build`, then the contrast script, and fix every failing pair before
using it. Guide: https://ui.ogom.in/docs/theming/
