import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import { DM_Mono, Instrument_Sans, Nunito, Space_Grotesk } from 'next/font/google';
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import './home.css';

// The home page is its own root layout: it loads the design kit in public/assets (system, motion,
// layout, cards, diagrams, moments), which must not reach the docs pages. Links between the two
// are full page loads, so neither side's styles leak into the other.
const sans = Instrument_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--font-instrument', display: 'swap', adjustFontFallback: false });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-mono', display: 'swap', adjustFontFallback: false });
const nunito = Nunito({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--d-font-nunito', display: 'swap' });
const grotesk = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--d-font-grotesk', display: 'swap' });

const title = 'OG UI: UI components for web apps, in seven design themes';
const description =
  'Open-source component library: 27 components as CSS classes, React wrappers and a 3 KB script, switching between clean, glass, liquid glass, neumorphism, clay, brutal and aurora with one attribute.';

export const metadata: Metadata = {
  metadataBase: new URL('https://ui.ogom.in'),
  title,
  description,
  alternates: { canonical: '/', types: { 'text/plain': '/llms.txt' } },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: '32x32' }], apple: '/apple-touch-icon.png' },
  openGraph: { siteName: 'OG UI', type: 'website', title, description: 'One markup, seven themes: 27 open-source components for React, Next.js, Vue, Svelte, Angular, Astro and plain HTML.', images: ['/share.jpg'] },
  twitter: { card: 'summary_large_image', images: ['/share.jpg'] },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export const viewport: Viewport = { themeColor: '#0f1f10', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

const palette = `:root {
  --p-bg: #0f1f10; --p-surface: #162a17; --p-ink: #ffffff; --p-muted: #9aa39a;
  --p-accent: #c6f19d; --p-accent-ink: #0f1f10; --p-action: #c6f19d; --p-action-ink: #0f1f10;
  --p-inv-bg: #ffffff; --p-inv-surface: #ecedec; --p-inv-ink: #0f1f10; --p-inv-muted: #606c60;
  --p-inv-accent: #0f1f10; --p-inv-accent-ink: #ffffff; --p-inv-action: #0f1f10; --p-inv-action-ink: #ffffff;
  --font-display: var(--font-instrument), "Instrument Sans", system-ui, sans-serif;
  --font-text: var(--font-instrument), "Instrument Sans", system-ui, sans-serif;
  --font-mono: var(--font-dm-mono), "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.028em;
  --display-tracking-xl: -0.036em;
  --display-stretch: 96%;
  --ly-scale: 1.04;
}
`;

const kit = [
  'system.css',
  'ui/cards.css',
  'motion/motion.css',
  'backgrounds/backgrounds.css',
  'layout/layout.css',
  'icons/icon.css',
  'diagrams/diagram.css',
];

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="sharp"
      data-buttons="arrow"
      data-ground="sand"
      className={`${sans.variable} ${mono.variable} ${nunito.variable} ${grotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        {kit.map((href) => (
          <link key={href} rel="stylesheet" href={`/assets/${href}`} />
        ))}
        {/* The dealt palette and type (start.mjs css), after the kit so it wins over system.css's defaults. */}
        <style dangerouslySetInnerHTML={{ __html: palette }} />
        {/* The hero's entrance and the moments' guards (motion.md): set before the first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);" +
              "document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500)",
          }}
        />
      </head>
      <body>
        {children}
        {/* After hydration: the kit edits the DOM (nav sheet, moments, diagrams), which must not race React. */}
        {['system.js', 'motion/motion.js', 'layout/layout.js', 'diagrams/mount.js'].map((src) => (
          <Script key={src} type="module" src={`/assets/${src}`} strategy="afterInteractive" />
        ))}
      </body>
    </html>
  );
}
