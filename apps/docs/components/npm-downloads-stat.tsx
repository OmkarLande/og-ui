'use client';

import { useEffect, useState } from 'react';

const OG_UI_PACKAGES = [
  '@og-ui/core',
  '@og-ui/cli',
  '@og-ui/react',
  '@og-ui/mcp',
  '@og-ui/tokens',
] as const;

const BASELINE_DOWNLOADS = 5596;

/**
 * Displays live total npm downloads across the @og-ui/* suite, starting with the
 * verified baseline and updating quietly via the official npm downloads API on mount.
 */
export function NpmDownloadsStat() {
  const [downloads, setDownloads] = useState<number>(BASELINE_DOWNLOADS);

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    const ctrl = new AbortController();

    Promise.all(
      OG_UI_PACKAGES.map((pkg) =>
        fetch(`https://api.npmjs.org/downloads/point/2020-01-01:2030-01-01/${encodeURIComponent(pkg)}`, {
          signal: ctrl.signal,
        })
          .then((res) => (res.ok ? (res.json() as Promise<{ downloads?: number }>) : null))
          .catch(() => null),
      ),
    )
      .then((results) => {
        if (ctrl.signal.aborted) return;
        const total = results.reduce((sum, entry) => sum + (typeof entry?.downloads === 'number' ? entry.downloads : 0), 0);
        if (total > 0) setDownloads(total);
      })
      .catch(() => {});

    return () => ctrl.abort();
  }, []);

  return (
    <div>
      <p className="figure-stat figure-stat--live">
        <span className="figure-live-dot" aria-hidden="true" />
        <span>{downloads.toLocaleString('en-US')}</span>
      </p>
      <p className="figure-desc">
        live{' '}
        <a
          className="figure-link"
          href="https://www.npmjs.com/~omkarlande"
          target="_blank"
          rel="noopener noreferrer"
        >
          npm downloads
        </a>{' '}
        across <code translate="no">@og-ui/*</code>
      </p>
    </div>
  );
}
