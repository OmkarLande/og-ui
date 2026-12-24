'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

export type Mode = 'light' | 'dark';

const subscribe = (onChange: () => void) => {
  const watcher = new MutationObserver(onChange);
  watcher.observe(document.documentElement, { attributeFilter: ['data-og-mode'] });
  return () => watcher.disconnect();
};
const read = (): Mode => (document.documentElement.dataset.ogMode === 'dark' ? 'dark' : 'light');

/** The site's own mode. The source of truth is data-og-mode on <html>, set before paint by <ModeScript>. */
export const useSiteMode = () => useSyncExternalStore(subscribe, read, (): Mode => 'light');

/** A mode picked for a preview. It holds until the site's own mode changes. */
export interface ModePick {
  mode: Mode;
  site: Mode;
}

/** The mode of a preview: the site's, unless the visitor picked another one. */
export function usePreviewMode() {
  const site = useSiteMode();
  const [pick, setPick] = useState<ModePick | null>(null);
  const mode = pick?.site === site ? pick.mode : site;
  return { mode, setMode: (m: Mode) => setPick({ mode: m, site }), pick, setPick };
}

/** Light / dark switch for the whole site, remembered per browser. */
export function ModeSwitch() {
  const mode = useSiteMode();

  useEffect(() => {
    const colour = getComputedStyle(document.documentElement).getPropertyValue('--d-bg').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colour);
  }, [mode]);

  return (
    <button
      type="button"
      className="mode-switch"
      aria-label="Dark mode for this site"
      aria-pressed={mode === 'dark'}
      onClick={() => {
        const next = mode === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.ogMode = next;
        try {
          localStorage.setItem('og-site-mode', next);
        } catch {}
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <g className="mode-switch__sun">
          <circle cx="8" cy="8" r="2.75" />
          <path d="M8 1.5v1M8 13.5v1M1.5 8h1M13.5 8h1M3.4 3.4l.7.7M11.9 11.9l.7.7M3.4 12.6l.7-.7M11.9 4.1l.7-.7" />
        </g>
        <path className="mode-switch__moon" d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1Z" />
      </svg>
    </button>
  );
}
