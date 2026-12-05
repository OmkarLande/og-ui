import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Geist_Mono, Manrope } from 'next/font/google';
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import './docs.css';
import { OgInit } from '../components/og-init';
import { PreviewThemeProvider } from '../components/theme-context';
import { Search } from '../components/search';

const sans = Manrope({ subsets: ['latin'], variable: '--d-font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--d-font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://ui.ogom.in'),
  title: { default: 'OG UI: one component library, seven design themes', template: '%s · OG UI' },
  description:
    'Open-source UI components in CSS, with React wrappers, that switch between clean, glass, liquid glass, neumorphism, clay, brutal and aurora themes with no code changes.',
  openGraph: { siteName: 'OG UI', type: 'website' },
  alternates: { types: { 'text/plain': '/llms.txt' } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="d-body">
        <a className="d-skip" href="#main">
          Skip to content
        </a>
        <PreviewThemeProvider>
          <header className="d-header">
            <div className="d-wrap d-header__row">
              <Link href="/" className="d-logo">
                <span className="d-logo__mark" aria-hidden="true" />
                OG UI
              </Link>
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
        <OgInit />
      </body>
    </html>
  );
}
