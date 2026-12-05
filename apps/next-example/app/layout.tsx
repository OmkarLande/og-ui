import type { ReactNode } from 'react';
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { ThemeProvider } from '@og-ui/react';

export const metadata = { title: 'OG UI + Next.js' };

export default function RootLayout({ children }: { children: ReactNode }) {
  // The same attributes the provider sets, so the server HTML is themed on first paint.
  return (
    <html lang="en" data-og-theme="clean" data-og-density="comfortable">
      <body style={{ margin: 0 }}>
        <ThemeProvider theme="clean">{children}</ThemeProvider>
      </body>
    </html>
  );
}
