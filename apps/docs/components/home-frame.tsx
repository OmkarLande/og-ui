'use client';

import { useEffect, useRef, useState } from 'react';
import { themes } from '@og-ui/tokens';
import { initOgUI } from '@og-ui/core/og-ui.js';

/**
 * The open pane of the home page's app frame: one live screen of OG UI with the theme picker
 * above it. The picker re-themes the pane itself, so the buttons change with everything else.
 */
export function HomeFrame({ html }: { html: string }) {
  const [theme, setTheme] = useState('glass');
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) initOgUI(ref.current);
  }, []);
  return (
    <div ref={ref} className="app__pane app__pane--open og-live" data-og-theme={theme} data-og-mode={mode}>
      <div className="app-open__bar" role="group" aria-label="Theme">
        {themes.map((t) => (
          <button
            key={t.name}
            type="button"
            className="og-button og-button--sm og-button--ghost"
            aria-pressed={t.name === theme}
            onClick={() => setTheme(t.name)}
          >
            {t.label.split(' / ')[0]}
          </button>
        ))}
        <button
          type="button"
          className="og-button og-button--sm"
          aria-pressed={mode === 'dark'}
          onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
        >
          Dark mode
        </button>
        {/* Phones: one select instead of eight small buttons, so every target is 44px. */}
        <div className="app-open__pick">
          <span className="og-select">
            <select aria-label="Theme" value={theme} onChange={(e) => setTheme(e.target.value)}>
              {themes.map((t) => (
                <option key={t.name} value={t.name}>
                  {t.label.split(' / ')[0]}
                </option>
              ))}
            </select>
          </span>
          <button type="button" className="og-button" aria-pressed={mode === 'dark'} onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}>
            Dark
          </button>
        </div>
      </div>
      <div className="app-open__stage" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
