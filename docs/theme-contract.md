The theme contract is the API between themes and components. Components only read the `--og-*` CSS variables listed here; every theme fills in every one of them. This page is the reference for contract **v1.2.0** (`CONTRACT_VERSION` in `@og-ui/tokens`, also in `dist/themes.json` and the header of `themes.css`).

## Stability promise

- **Within 1.x, tokens are only added, never removed or renamed.** A new token always ships with a default in `shared.ts`, so an existing theme keeps working after one added line.
- **Values are not part of the promise.** A built-in theme may retune a colour or shadow in any release; the variable name stays.
- **Removing or renaming a token needs contract 2.0**, after at least one 1.x minor release in which the old token is marked deprecated here and in its doc comment, and still emitted.
- A snapshot test (`packages/tokens/test/contract.test.mjs`) lists every variable each theme emits and fails if one disappears or changes name, so a breaking change can't land by accident.

## How a token becomes a variable

A theme is a `Theme` object (`packages/tokens/src/contract.ts`). Its fields compile to CSS variables:

- colour roles: `color.textMuted` becomes `--og-color-text-muted`
- palette: `color.palette[0]` becomes `--og-palette-1`
- surfaces: `surface.raised.bgSolid` becomes `--og-surface-raised-bg-solid`
- feel: short names, listed below (`feel.pressTransform` becomes `--og-press`)

Colour, surface and effect tokens have a light and a dark value. `data-og-mode="light"` or `"dark"` picks one; without it the OS setting decides. Feel tokens are shared by both modes.

## Colour roles

- `bg` → `--og-color-bg`: page background colour. Example: `var(--og-light, #faf9f6)` in light mode and `var(--og-dark, #1e1e1e)` in dark, so users can set their own
- `bgImage` → `--og-color-bg-image`: page background image (gradients for glass and aurora, graph paper for brutal), or `none`. Example: `radial-gradient(at 20% 10%, #c7d2fe, transparent 60%)`
- `bgSize` → `--og-color-bg-size`: `background-size` for `bgImage`. Example: `auto`, or `24px 24px` for a repeating grid
- `text` → `--og-color-text`: main text. Example: `#0a0a0b`
- `onTint` → `--og-color-on-tint`: text on palette-tinted cards; usually the same as `text`, ink when a theme paints cards in full colour. Example: `#0a0a0b`
- `textMuted` → `--og-color-text-muted`: secondary text, hints, placeholders; 4.5:1 on `bg`. Example: `#62626d`
- `divider` → `--og-color-divider`: hairlines inside components (table rows, accordion items, menu separators); must show on every surface, even in borderless themes. Example: `color-mix(in oklab, var(--og-color-text) 10%, transparent)` (the shared default)
- `scrim` → `--og-color-scrim`: the dimmed layer behind modal dialogs. Example: `color-mix(in oklab, var(--og-color-bg) 35%, rgb(0 0 0 / 0.45))` (the shared default)
- `accent` → `--og-color-accent`: brand and primary-action colour. Example: `var(--og-accent, #1e1e1e)`, so users can re-tint any theme with `--og-accent`
- `accentContrast` → `--og-color-accent-contrast`: text and icons on the accent. Example: `var(--og-accent-contrast, #ffffff)`
- `accentBorder` → `--og-color-accent-border`: border around accent-filled controls. Example: `transparent`, or ink for brutalism
- `focusRing` → `--og-color-focus-ring`: keyboard focus outline; 3:1 against `bg`. Example: `var(--og-accent, #1e1e1e)`
- `success` → `--og-color-success`: positive status (alerts, toasts, badges); 4.5:1 on `bg`. Example: `#15803d`
- `warning` → `--og-color-warning`: caution status; 4.5:1 on `bg`. Example: `#b45309`
- `danger` → `--og-color-danger`: destructive actions and errors; 4.5:1 on `bg`. Example: `#b91c1c`
- `palette` → `--og-palette-1` … `--og-palette-6`: six categorical colours for tags, avatars, chart series and tinted cards; each must read on `bg`. Example: `#2563eb`

## Effect

- `effect.glow` → `--og-effect-glow`: glow around accent controls, as a `box-shadow`. Use `0 0 0 transparent` for none so it can be layered with other shadows. Example: `0 0 24px -4px color-mix(in oklab, var(--og-accent) 55%, transparent)`

## Surfaces

Three materials: `raised` (cards, buttons, anything above the page), `inset` (inputs, wells, tracks, pressed states) and `overlay` (dialogs, popovers, menus, toasts). Each has the same six tokens; replace `raised` with `inset` or `overlay` in the names.

- `bg` → `--og-surface-raised-bg`: fill; may be translucent for glass. Example: `rgba(255, 255, 255, 0.55)`
- `bgSolid` → `--og-surface-raised-bg-solid`: opaque fill used under `prefers-reduced-transparency`; must look right on `bg`. Example: `color-mix(in oklab, var(--og-light, #faf9f6) 40%, #ffffff)`, so it follows the page colour
- `border` → `--og-surface-raised-border`: border colour (width is `--og-border-width`), or `transparent`. Example: `#e4e4e7`
- `shadow` → `--og-surface-raised-shadow`: `box-shadow`, two layers at most. Example: `0 1px 2px rgba(10, 10, 11, 0.05)`
- `backdrop` → `--og-surface-raised-backdrop`: `backdrop-filter`; only `overlay` should blur, so use `none` for `raised` and `inset`. Example: `blur(20px) saturate(1.6)`
- `highlight` → `--og-surface-raised-highlight`: the effect slot, a background painted on a `::before` layer above the fill and below the content (glass shine, clay sheen, specular edges, textures), or `none`. Example: `linear-gradient(180deg, rgba(255, 255, 255, 0.5), transparent 40%)`

## Feel

- `radius.sm` → `--og-radius-sm`: small parts (checkboxes, tab indicators, code chips). Example: `6px`
- `radius.md` → `--og-radius-md`: medium parts (menu items, tooltips). Example: `8px`
- `radius.lg` → `--og-radius-lg`: large containers (cards, dialogs, tables, accordions). Example: `12px`
- `radius.full` → `--og-radius-full`: fully round (avatars, switches, badges). Example: `9999px`
- `radius.control` → `--og-radius-control`: buttons and inputs. Example: `8px`, or `9999px` for pills
- `borderWidth` → `--og-border-width`: every surface and control border. Example: `1px`
- `fontFamily` → `--og-font`: body font stack. Example: `Inter, ui-sans-serif, system-ui, sans-serif`
- `fontFamilyDisplay` → `--og-font-display`: headings and display text. Example: `"Space Grotesk", ui-sans-serif, sans-serif`
- `fontFamilyMono` → `--og-font-mono`: code, labels, numbers. Example: `"Geist Mono", ui-monospace, monospace`
- `fontWeightStrong` → `--og-font-weight-strong`: buttons, labels, badges. Example: `500`
- `tintStrength` → `--og-tint-strength`: how strongly palette tints fill a card (`og-card--tint-1..6`). Example: `14%`, or `100%` for full-colour cards
- `pressTransform` → `--og-press`: transform while a control is pressed. Example: `translateY(1px)`
- `hoverTransform` → `--og-hover`: transform on hover for raised controls, or `none`. Example: `translateY(-1px)`
- `duration` → `--og-duration`: base transition duration. Example: `150ms`
- `easing` → `--og-easing`: easing curve; springy themes may overshoot. Example: `cubic-bezier(0.2, 0, 0, 1)`

## Derived variables

OG UI also emits variables that themes don't set. Components read these instead of the raw tokens, so one place can respond to user settings. They are covered by the same stability promise.

- `--og-surface-<name>-fill`: `bg`, or `bgSolid` under `prefers-reduced-transparency`
- `--og-surface-<name>-filter`: `backdrop`, or `none` under `prefers-reduced-transparency`
- `--og-color-accent-text` (since 1.1): the accent as readable text or a line icon: links, selected items; 4.5:1 on `bg`, on every `bgSolid` and on an accent tint of up to 16%. Follows `--og-accent`. Use `accent` itself only for fills
- `--og-motion-hover`, `--og-motion-press`, `--og-motion-duration`: `--og-hover`, `--og-press` and `--og-duration`, switched off under `prefers-reduced-motion`
- `--og-control-h-sm`, `--og-control-h-md`, `--og-control-h-lg`, `--og-control-px`, `--og-card-pad`, `--og-gap`: sizes set by `data-og-density="comfortable"` (default) or `"compact"`

## User inputs

Read but never emitted, so anything you set on `<html>`, or on an element with its own `data-og-theme`, wins over the theme's own default. They are covered by the same stability promise.

- `--og-accent` and `--og-accent-contrast`: re-tint any theme
- `--og-light` (since 1.2): the page colour in light mode. Example: `#f5f0e6`
- `--og-dark` (since 1.2): the page colour in dark mode. Example: `#1a1a2e`
- `--og-backdrop-photo`: the image for `data-og-backdrop="photo"`

Cards, inputs and overlays are mixed from the page colour, so they follow `--og-light` and `--og-dark`. Text colours don't change with them: keep `--og-light` a light colour (about as light as `#eeeeee`, or lighter) and `--og-dark` a dark one (about as dark as `#262626`, or darker), or text stops being readable. `pnpm --filter @og-ui/tokens contrast` checks every theme at its defaults and with three custom pairs.

Default page colours:

- clean: `#faf9f6` light, `#1e1e1e` dark
- glass: `#f5ebe4` light, `#191d2e` dark
- liquid-glass: `#d4e4f7` light, `#151e2e` dark
- neumorphism: `#eceff4` light, `#2a2d34` dark
- clay: `#fbdccf` light, `#2a1d19` dark
- brutal: `#fffbea` light, `#1e1e1e` dark
- aurora: `#ecfbf6` light, `#161f27` dark

## Write a new theme

- Create `packages/tokens/src/themes/<name>.ts` and export `defineTheme({ ... })`. TypeScript flags any missing token, so start from a built-in theme close to the look you want.
- Reuse the defaults in `shared.ts` where you have no opinion: `divider`, `scrim`, `status`, `palettes`, `noGlow`, `accent()` / `accentContrast()` so `--og-accent` keeps working, and `lightPage()` / `darkPage()` for `bg` with `mix()` for the surfaces so `--og-light` and `--og-dark` do.
- Add the theme to `src/themes/index.ts` and run `pnpm build`. It compiles into `themes.css`, a standalone `themes/<name>.css`, a scoped `themes/<name>.scoped.css` and `themes.json`.
- Refresh the contract snapshot for the new theme: `UPDATE_CONTRACT=1 pnpm --filter @og-ui/tokens test`. The test checks it emits exactly the same variables as every other theme.
- Check it: `pnpm --filter @og-ui/tokens contrast` (WCAG AA pairs), then `pnpm test` (axe and keyboard in every theme and mode).

Rules a theme must keep: text pairs reach 4.5:1 and `focusRing` 3:1; shadows have two layers at most; only `overlay` blurs; `bgSolid` looks right on `bg`; motion is transform, opacity and colour only.

## Add a token (contributors)

- Add the field to `contract.ts` with a doc comment saying what it is for, add a default to `shared.ts`, and set it in every built-in theme.
- Read it in components through `var(--og-...)`, never a hard-coded value.
- Bump `CONTRACT_VERSION` by a minor version, list the token on this page, run `UPDATE_CONTRACT=1 pnpm --filter @og-ui/tokens test`, and add a `minor` changeset for `@og-ui/tokens`.
