import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Geist, Geist_Mono, Nunito, Space_Grotesk } from 'next/font/google';
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import '../site.css';
import '../docs.css';
import { OgBrandMark } from '../../components/brand-mark';
import { FrameworkProvider } from '../../components/framework-context';
import { ModeScript } from '../../components/mode-script';
import { OgInit } from '../../components/og-init';
import { Search } from '../../components/search';
import { ModeSwitch } from '../../components/site-mode';
import { PreviewThemeProvider } from '../../components/theme-context';
import { components } from '../../lib/components';
import { themeList } from '../../lib/theme-list';

const sans = Geist({ subsets: ['latin'], variable: '--d-font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--d-font-mono', display: 'swap' });
// Only some themes use these two, so the browser fetches them when one does.
const nunito = Nunito({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--d-font-nunito', display: 'swap', preload: false });
const grotesk = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--d-font-grotesk', display: 'swap', preload: false });

const searchEntries = components.map(({ title, group, summary, slug }) => ({ title, group, summary, href: `/docs/components/${slug}/` }));

export const metadata: Metadata = {
  metadataBase: new URL('https://ui.ogom.in'),
  title: { default: 'OG UI: one component library, seven design themes', template: '%s · OG UI' },
  description:
    'Open-source UI components in CSS, with standalone React wrappers and multi-framework examples, switching between seven design themes with zero CSS rewrites.',
  openGraph: { siteName: 'OG UI', type: 'website', images: ['/share.jpg'] },
  twitter: { card: 'summary_large_image', images: ['/share.jpg'] },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: { types: { 'text/plain': '/llms.txt' } },
};

export const viewport: Viewport = { themeColor: '#f2f0ef' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-og-mode="light"
      className={`${sans.variable} ${mono.variable} ${nunito.variable} ${grotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ModeScript />
      </head>
      <body className="d-body" suppressHydrationWarning>
        <a className="d-skip" href="#main">
          Skip to content
        </a>
        <FrameworkProvider>
          <PreviewThemeProvider themes={themeList}>
            <OgInit />
            <header className="d-header">
              <div className="d-wrap d-header__row">
                <a href="/" className="d-logo" translate="no">
                  <OgBrandMark size={26} />
                  <span className="d-logo__word">
                    OG <span>UI</span>
                  </span>
                </a>
                <div className="d-header__end">
                  <nav className="d-nav" aria-label="Main">
                    <Link href="/docs/installation/">Install</Link>
                    <Link href="/docs/components/">Components</Link>
                    <Link href="/docs/theming/">Theming</Link>
                  </nav>
                  <Search components={searchEntries} />
                  <ModeSwitch />
                </div>
              </div>
            </header>
            <div id="main">{children}</div>
            <footer className="d-footer">
              <div className="d-wrap d-footer__row">
                <span>
                  OG UI · MIT licence
                </span>
                <span>
                  Built by{' '}
                  <a href="https://about.ogom.in/" target="_blank" rel="noopener noreferrer author">
                    Omkar Lande
                  </a>{' '}
                  · Powered by{' '}
                  <a href="https://veronica.ogom.in/" target="_blank" rel="noopener noreferrer">
                    Veronica
                  </a>{' '}
                  · Designed by{' '}
                  <a href="https://ui.ogom.in/" target="_blank" rel="noopener noreferrer">
                    OG UI
                  </a>
                </span>
                <span>
                  <a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a> ·{' '}
                  <a href="/r/index.json">registry</a>
                </span>
              </div>
            </footer>
          </PreviewThemeProvider>
        </FrameworkProvider>
      </body>
    </html>
  );
}
