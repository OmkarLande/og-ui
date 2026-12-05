// Guide pages as Markdown, shared by the pages (lib/markdown.tsx) and /llms-full.txt.

export const installation = `
OG UI is CSS classes that read a theme contract, plus a 3 KB script for the few behaviours HTML can't do alone. Pick one way in.

## Copy the files into your project (recommended)

The CLI copies themes and components into your project, so you own the code, like shadcn/ui.

\`\`\`bash
npx @og-ui/cli init                 # default theme + base styles + og-ui/index.css
npx @og-ui/cli add button dialog    # component CSS
npx @og-ui/cli add tabs --react     # plus the React source
npx @og-ui/cli theme glass          # another theme; switch with data-og-theme="glass"
\`\`\`

Then import \`og-ui/index.css\` once, in your root layout or main file. The CLI keeps files you have changed unless you pass \`--overwrite\`.

## Or with the shadcn CLI

Every item is in shadcn's registry format, so the shadcn CLI installs it too:

\`\`\`bash
npx shadcn add https://ui.ogom.in/r/og-ui.json
npx shadcn add https://ui.ogom.in/r/button.json
\`\`\`

## Or from npm

\`\`\`bash
npm i @og-ui/tokens @og-ui/core
\`\`\`

\`\`\`js
import '@og-ui/tokens/themes.css';   // all seven themes
import '@og-ui/core/og-ui.css';      // every component
import { initOgUI } from '@og-ui/core/og-ui.js';
initOgUI();                          // keyboard for menus and tabs, sliders, toasts
\`\`\`

## React

\`\`\`bash
npm i @og-ui/react @og-ui/core @og-ui/tokens
\`\`\`

\`\`\`tsx
// app/layout.tsx (Next.js app router)
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { ThemeProvider } from '@og-ui/react';

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-og-theme="clean">
      <body><ThemeProvider theme="clean">{children}</ThemeProvider></body>
    </html>
  );
}
\`\`\`

The components are thin, typed wrappers over the same classes. They forward refs, pass native props through and are safe to render on the server.

## Pick a theme and mode

Set attributes on \`<html>\` (or any element, to theme one section):

\`\`\`html
<html data-og-theme="glass" data-og-mode="dark" data-og-density="compact">
\`\`\`

- \`data-og-theme\`: clean (default), glass, liquid-glass, neumorphism, clay, brutal, aurora
- \`data-og-mode\`: light, dark, or leave it out to follow the system
- \`data-og-density\`: comfortable (default) or compact
- \`--og-accent\`: any colour re-tints every theme, e.g. \`style="--og-accent: #0ea5e9"\`
`;

export const theming = `
Components never read raw colours or shadows. They read semantic roles from one **theme contract** ("a raised surface", "the accent", "the press effect"), and every theme fills that contract in. Switching themes therefore never touches component code.

## The contract

A theme has a **feel**, shared by both modes, and a **light** and **dark** mode.

**Colour roles** (per mode): \`bg\`, \`bgImage\`, \`bgSize\`, \`text\`, \`textMuted\`, \`onTint\`, \`border\`, \`accent\`, \`accentContrast\`, \`accentBorder\`, \`focusRing\`, \`success\`, \`warning\`, \`danger\`, and a six-colour \`palette\` for tags, avatars, charts and tinted cards.

**Surfaces** (per mode): three materials, \`raised\` (cards, buttons), \`inset\` (inputs, wells, tracks) and \`overlay\` (dialogs, popovers, toasts). Each has \`bg\`, \`bgSolid\` (the opaque fallback for reduced transparency), \`border\`, \`shadow\` (two layers at most), \`backdrop\` (blur: overlay only) and \`highlight\` (an effect layer under the content, used for glass shine, clay sheen and textures).

**Effect** (per mode): \`glow\` around accent controls.

**Feel**: radii (\`sm\`, \`md\`, \`lg\`, \`full\`, \`control\`), \`borderWidth\`, three font families (body, display, mono), \`fontWeightStrong\`, \`tintStrength\`, \`pressTransform\`, \`hoverTransform\`, \`duration\` and \`easing\`.

Every field becomes a CSS variable: \`--og-color-text\`, \`--og-surface-raised-shadow\`, \`--og-radius-control\` and so on. The live table below shows every value for the theme you pick.

## Write your own theme

A theme is one TypeScript file. \`defineTheme\` type-checks it against the contract, so a missing field is a compile error.

\`\`\`ts
// packages/tokens/src/themes/paper.ts
import { defineTheme } from '../contract.js';
import { accent, accentContrast, fonts, noGlow, palettes, status } from '../shared.js';

export default defineTheme({
  name: 'paper',
  label: 'Paper',
  description: 'Cream paper, ink outlines, no shadows.',
  feel: {
    radius: { sm: '2px', md: '4px', lg: '6px', full: '9999px', control: '4px' },
    borderWidth: '1.5px',
    fontFamily: fonts.sans,
    fontFamilyDisplay: 'Georgia, serif',
    fontFamilyMono: fonts.mono,
    tintStrength: '18%',
    fontWeightStrong: '600',
    pressTransform: 'translateY(1px)',
    hoverTransform: 'none',
    duration: '120ms',
    easing: 'ease-out',
  },
  modes: {
    light: {
      color: {
        bg: '#fbf7ee', bgImage: 'none', bgSize: 'auto',
        text: '#1c1917', onTint: '#1c1917', textMuted: '#57534e',
        border: '#1c1917',
        accent: accent('#b45309'), accentContrast: accentContrast('#ffffff'),
        accentBorder: '#1c1917', focusRing: accent('#b45309'),
        ...status.light, palette: [...palettes.light],
      },
      effect: { glow: noGlow },
      surface: {
        raised:  { bg: '#fffdf8', bgSolid: '#fffdf8', border: '#1c1917', shadow: 'none', backdrop: 'none', highlight: 'none' },
        inset:   { bg: '#f5efe2', bgSolid: '#f5efe2', border: '#1c1917', shadow: 'none', backdrop: 'none', highlight: 'none' },
        overlay: { bg: '#fffdf8', bgSolid: '#fffdf8', border: '#1c1917', shadow: '4px 4px 0 #1c1917', backdrop: 'none', highlight: 'none' },
      },
    },
    dark: { /* the same shape with dark values */ },
  },
});
\`\`\`

Then add it to \`src/themes/index.ts\` and run \`pnpm build\`. It's compiled to \`themes.css\`, to \`themes/paper.css\` on its own, and to JSON for other platforms.

## Check it

\`\`\`bash
pnpm --filter @og-ui/tokens contrast   # WCAG 2.2 AA: text, muted text, accent, focus ring, surfaces, badges
pnpm test                              # axe in every theme and mode, plus keyboard tests
pnpm test:perf                         # theme-switch time, scroll FPS, hover cost on 3,000 components
\`\`\`

## Rules a theme must keep

- \`focusRing\` has 3:1 contrast against \`bg\`; text pairs reach 4.5:1.
- Shadows have two layers at most. They are the main paint cost.
- Only \`overlay\` may blur (\`backdrop\`). Repeated elements fake glass with a translucent fill.
- \`bgSolid\` must look right on \`bg\`: it replaces translucent fills when people ask for reduced transparency.
- Motion is transform, opacity and colour only. OG UI turns hover and press motion off under \`prefers-reduced-motion\`.

## Theme one section

Themes nest: any element with \`data-og-theme\` (and optionally \`data-og-mode\`) re-themes everything inside it. That's how this site shows each component in all seven themes on one page.
`;
