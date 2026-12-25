import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Geist, Geist_Mono, Nunito, Space_Grotesk } from 'next/font/google';
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import '../site.css';
import './home.css';
import { ModeScript } from '../../components/mode-script';

const sans = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });
// Only some themes use these two, so the browser fetches them when one does.
const nunito = Nunito({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--d-font-nunito', display: 'swap', preload: false });
const grotesk = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--d-font-grotesk', display: 'swap', preload: false });

const title = 'OG UI — One component library, seven design themes';
const description =
  'Open-source component library: 60 components as CSS classes, standalone React wrappers and a 7 KB script, switching between Clean, Glass, Liquid Glass, Neumorphism, Clay, Brutal and Aurora with one attribute.';

export const metadata: Metadata = {
  metadataBase: new URL('https://ui.ogom.in'),
  title,
  description,
  alternates: { canonical: '/', types: { 'text/plain': '/llms.txt' } },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    siteName: 'OG UI',
    type: 'website',
    url: '/',
    title,
    description:
      'One markup, seven themes: 60 open-source components for React, Next.js, Vue, Angular, Svelte, Astro and plain HTML.',
    images: ['/share.jpg'],
  },
  twitter: { card: 'summary_large_image', images: ['/share.jpg'] },
};

// Structured data: what OG UI is and where the code lives.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareSourceCode',
  name: 'OG UI',
  description,
  url: 'https://ui.ogom.in/',
  codeRepository: 'https://github.com/OmkarLande/og-ui',
  programmingLanguage: ['CSS', 'TypeScript', 'JavaScript'],
  runtimePlatform: ['React', 'Next.js', 'Vue', 'Angular', 'Svelte', 'Astro', 'HTML'],
  license: 'https://opensource.org/licenses/MIT',
  author: { '@type': 'Person', name: 'Omkar Lande', url: 'https://about.ogom.in/' },
};

export const viewport: Viewport = {
  themeColor: '#f2f0ef',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function HomeLayout({ children }: { children: ReactNode }) {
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
      <body className="h-body" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
