// Guide pages as Markdown, shared by the pages (lib/markdown.tsx) and /llms-full.txt.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** The contract reference lives in the repo's docs/ folder, read at build time. */
export const contract = readFileSync(join(process.cwd(), '../../docs/theme-contract.md'), 'utf8');

export const installation = `
OG UI is CSS classes that read a theme contract, plus a 7 KB script for the few behaviours HTML can't do alone. Pick one way in.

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

## Use it with your framework

OG UI is plain CSS classes, so it works in any framework: load the two stylesheets once, call \`initOgUI()\` once in the browser, and write the markup from the component pages. React also gets typed components (\`@og-ui/react\`).

### Next.js (app router)

\`\`\`bash
npm i @og-ui/react @og-ui/core @og-ui/tokens
\`\`\`

\`\`\`tsx
// app/layout.tsx
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { OgThemeProvider } from '@og-ui/react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-og-theme="clean">
      <body>
        <OgThemeProvider theme="clean">{children}</OgThemeProvider>
      </body>
    </html>
  );
}
\`\`\`

\`\`\`tsx
// app/page.tsx: a server component; the OG UI components are client components already
import { OgButton, OgCard } from '@og-ui/react';

export default function Page() {
  return (
    <OgCard title="Invoice #1042" footer={<OgButton variant="primary">Send</OgButton>}>
      $4,200 for design system work.
    </OgCard>
  );
}
\`\`\`

\`OgThemeProvider\` starts the behaviours and lets any client component call \`useOgTheme()\` to switch theme, mode, density or the light and dark page colour. The components forward refs, pass native props through and render on the server.

### React (Vite)

\`\`\`tsx
// src/main.tsx
import { createRoot } from 'react-dom/client';
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { OgThemeProvider, OgButton, useOgToast } from '@og-ui/react';

function App() {
  const toast = useOgToast();
  return <OgButton variant="primary" onClick={() => toast('Saved', { variant: 'success' })}>Save</OgButton>;
}

createRoot(document.getElementById('root')!).render(
  <OgThemeProvider theme="glass" mode="auto"><App /></OgThemeProvider>,
);
\`\`\`

### Vue 3

\`\`\`bash
npm i @og-ui/core @og-ui/tokens
\`\`\`

\`\`\`ts
// src/main.ts
import { createApp } from 'vue';
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { initOgUI } from '@og-ui/core/og-ui.js';
import App from './App.vue';

createApp(App).mount('#app');
initOgUI();
\`\`\`

\`\`\`html
<!-- src/App.vue -->
<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import { ogToast } from '@og-ui/core/og-ui.js';

const theme = ref('clean');
watchEffect(() => (document.documentElement.dataset.ogTheme = theme.value));
</script>

<template>
  <article class="og-card">
    <h3 class="og-card__title">Theme</h3>
    <label class="og-field">
      <span class="og-label">Theme</span>
      <span class="og-select">
        <select v-model="theme">
          <option value="clean">Clean</option>
          <option value="glass">Glass</option>
          <option value="clay">Clay</option>
        </select>
      </span>
    </label>
    <button class="og-button og-button--primary" @click="ogToast('Saved', { variant: 'success' })">Save</button>
  </article>
</template>
\`\`\`

**Nuxt:** add the two stylesheets to \`css\` in \`nuxt.config.ts\` and call \`initOgUI()\` from a client-only plugin (\`plugins/og-ui.client.ts\`).

### Angular

\`\`\`json
// angular.json → projects.<app>.architect.build.options
"styles": [
  "node_modules/@og-ui/tokens/dist/themes.css",
  "node_modules/@og-ui/core/dist/og-ui.css",
  "src/styles.css"
]
\`\`\`

\`\`\`ts
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { initOgUI } from '@og-ui/core/og-ui.js';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent).then(() => initOgUI());
\`\`\`

\`\`\`ts
// src/app/app.component.ts
import { Component } from '@angular/core';
import { ogToast } from '@og-ui/core/og-ui.js';

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <article class="og-card">
      <h3 class="og-card__title">Invoice #1042</h3>
      <button class="og-button og-button--primary" (click)="send()">Send</button>
    </article>
  \`,
})
export class AppComponent {
  send() {
    ogToast('Invoice sent', { variant: 'success' });
  }
}
\`\`\`

With server-side rendering, call \`initOgUI()\` only in the browser (\`afterNextRender\` or \`isPlatformBrowser\`).

### Svelte and SvelteKit

\`\`\`html
<!-- src/routes/+layout.svelte (SvelteKit) or App.svelte -->
<script lang="ts">
  import '@og-ui/tokens/themes.css';
  import '@og-ui/core/og-ui.css';
  import { onMount } from 'svelte';
  import { initOgUI } from '@og-ui/core/og-ui.js';

  let { children } = $props();
  onMount(() => initOgUI());
</script>

{@render children()}
\`\`\`

\`\`\`html
<button class="og-button og-button--primary">Save</button>
\`\`\`

Set \`data-og-theme\` on \`<html>\` in \`src/app.html\` so the first paint is themed.

### Astro

\`\`\`html
---
// src/layouts/Layout.astro
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
---
<html lang="en" data-og-theme="aurora">
  <body>
    <slot />
    <script>
      import { initOgUI } from '@og-ui/core/og-ui.js';
      initOgUI();
    </script>
  </body>
</html>
\`\`\`

### Plain HTML

No build step: load the files from a CDN.

\`\`\`html
<!doctype html>
<html lang="en" data-og-theme="clean">
  <head>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@og-ui/tokens@0.1/dist/themes.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@og-ui/core@0.1/dist/og-ui.css" />
  </head>
  <body>
    <button class="og-button og-button--primary">Save</button>
    <script type="module">
      import { initOgUI } from 'https://cdn.jsdelivr.net/npm/@og-ui/core@0.1/dist/og-ui.js';
      initOgUI();
    </script>
  </body>
</html>
\`\`\`

## Pick a theme and mode

Set attributes on \`<html>\` (or any element, to theme one section):

\`\`\`html
<html data-og-theme="glass" data-og-mode="dark" data-og-density="compact">
\`\`\`

- \`data-og-theme\`: clean (default), glass, liquid-glass, neumorphism, clay, brutal, aurora
- \`data-og-mode\`: light, dark, or leave it out to follow the system
- \`data-og-density\`: comfortable (default) or compact
- \`--og-accent\`: any colour re-tints every theme, e.g. \`style="--og-accent: #0ea5e9"\`
- \`--og-light\` and \`--og-dark\`: your own page colour for each mode, e.g. \`style="--og-light: #f5f0e6; --og-dark: #1a1a2e"\`
`;

export const theming = `
Components never read raw colours or shadows. They read semantic roles from one **theme contract** ("a raised surface", "the accent", "the press effect"), and every theme fills that contract in. Switching themes therefore never touches component code.

## The contract

A theme has a **feel**, shared by both modes, and a **light** and **dark** mode. The contract is frozen at v1.0: within 1.x tokens are only added, never removed or renamed. [The contract reference](/docs/theming/contract/) lists every token with its CSS variable, an example and the full stability promise.

**Colour roles** (per mode): \`bg\`, \`bgImage\`, \`bgSize\`, \`text\`, \`textMuted\`, \`onTint\`, \`border\`, \`accent\`, \`accentContrast\`, \`accentBorder\`, \`focusRing\`, \`success\`, \`warning\`, \`danger\`, and a six-colour \`palette\` for tags, avatars, charts and tinted cards.

**Surfaces** (per mode): three materials, \`raised\` (cards, buttons), \`inset\` (inputs, wells, tracks) and \`overlay\` (dialogs, popovers, toasts). Each has \`bg\`, \`bgSolid\` (the opaque fallback for reduced transparency), \`border\`, \`shadow\` (two layers at most), \`backdrop\` (blur: overlay only) and \`highlight\` (an effect layer under the content, used for glass shine, clay sheen and textures).

**Effect** (per mode): \`glow\` around accent controls.

**Feel**: radii (\`sm\`, \`md\`, \`lg\`, \`full\`, \`control\`), \`borderWidth\`, three font families (body, display, mono), \`fontWeightStrong\`, \`tintStrength\`, \`pressTransform\`, \`hoverTransform\`, \`duration\` and \`easing\`.

Every field becomes a CSS variable: \`--og-color-text\`, \`--og-surface-raised-shadow\`, \`--og-radius-control\` and so on. The live table below shows every value for the theme you pick.

## Choose your light and dark colour

Every theme has a page colour for each mode. Clean uses an off-white, \`#f2f0ef\`, and a soft dark, \`#1e1e1e\`. Set your own with two variables, on \`<html>\` or on any element that has its own \`data-og-theme\`:

\`\`\`css
:root {
  --og-light: #f5f0e6; /* the page in light mode */
  --og-dark: #1a1a2e;  /* the page in dark mode */
}
\`\`\`

In React, pass them to the provider, or change them later with \`setLightColor\` and \`setDarkColor\` from \`useOgTheme()\`:

\`\`\`tsx
<OgThemeProvider lightColor="#f5f0e6" darkColor="#1a1a2e">
\`\`\`

Cards, inputs and overlays are mixed from the page colour, so they follow it in all seven themes. Text colours stay as they are: keep \`--og-light\` a light colour and \`--og-dark\` a dark one, or text stops being readable.

## Write your own theme

A theme is one TypeScript file. \`defineTheme\` type-checks it against the contract, so a missing field is a compile error.

\`\`\`ts
// packages/tokens/src/themes/paper.ts
import { defineTheme } from '../contract.js';
import { accent, accentContrast, divider, fonts, lightPage, mix, noGlow, palettes, scrim, status } from '../shared.js';

const light = lightPage('#fbf7ee'); // people can change it with --og-light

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
        bg: light, bgImage: 'none', bgSize: 'auto',
        text: '#1c1917', onTint: '#1c1917', textMuted: '#57534e',
        divider, scrim,
        accent: accent('#b45309'), accentContrast: accentContrast('#ffffff'),
        accentBorder: '#1c1917', focusRing: accent('#b45309'),
        ...status.light, palette: [...palettes.light],
      },
      effect: { glow: noGlow },
      surface: {
        raised:  { bg: mix(light, 40, '#ffffff'), bgSolid: mix(light, 40, '#ffffff'), border: '#1c1917', shadow: 'none', backdrop: 'none', highlight: 'none' },
        inset:   { bg: light, bgSolid: light, border: '#1c1917', shadow: 'none', backdrop: 'none', highlight: 'none' },
        overlay: { bg: mix(light, 40, '#ffffff'), bgSolid: mix(light, 40, '#ffffff'), border: '#1c1917', shadow: '4px 4px 0 #1c1917', backdrop: 'none', highlight: 'none' },
      },
    },
    dark: { /* the same shape with dark values, from darkPage() */ },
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
