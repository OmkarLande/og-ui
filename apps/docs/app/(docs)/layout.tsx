import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { DM_Mono, Instrument_Sans, Nunito, Space_Grotesk } from 'next/font/google';
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import '../docs.css';
import { OgInit } from '../../components/og-init';
import { PreviewThemeProvider } from '../../components/theme-context';
import { Search } from '../../components/search';

const sans = Instrument_Sans({ subsets: ['latin'], variable: '--d-font-sans', display: 'swap' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--d-font-mono', display: 'swap' });
const nunito = Nunito({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--d-font-nunito', display: 'swap' });
const grotesk = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--d-font-grotesk', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://ui.ogom.in'),
  title: { default: 'OG UI: one component library, seven design themes', template: '%s · OG UI' },
  description:
    'Open-source UI components in CSS, with React wrappers, that switch between clean, glass, liquid glass, neumorphism, clay, brutal and aurora themes with no code changes.',
  openGraph: { siteName: 'OG UI', type: 'website', images: ['/share.jpg'] },
  twitter: { card: 'summary_large_image', images: ['/share.jpg'] },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: '32x32' }], apple: '/apple-touch-icon.png' },
  alternates: { types: { 'text/plain': '/llms.txt' } },
};

export const viewport: Viewport = { themeColor: '#0f1f10' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${nunito.variable} ${grotesk.variable}`} suppressHydrationWarning>
      {/* Browser extensions add attributes to <html>/<body> before React hydrates. */}
      <body className="d-body" suppressHydrationWarning>
        <a className="d-skip" href="#main">
          Skip to content
        </a>
        <PreviewThemeProvider>
          <OgInit />
          <header className="d-header">
            <div className="d-wrap d-header__row">
              <a href="/" className="d-logo">
                <span className="d-logo__mark" aria-hidden="true" />
                OG UI
              </a>
              <div className="d-header__end">
                <nav className="d-nav" aria-label="Main">
                  <Link href="/docs/installation/">Install</Link>
                  <Link href="/docs/components/button/">Components</Link>
                  <Link href="/docs/theming/">Theming</Link>
                  <a href="/llms.txt">llms.txt</a>
                </nav>
                <Search />
              </div>
            </div>
          </header>
          <div id="main">{children}</div>
          <footer className="d-footer">
            <div className="d-wrap d-footer__row">
              <span>OG UI · MIT licence · built by Omkar Lande</span>
              <span>
                <a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a> ·{' '}
                <a href="/r/index.json">registry</a>
              </span>
            </div>
          </footer>
        </PreviewThemeProvider>
      </body>
    </html>
  );
}
