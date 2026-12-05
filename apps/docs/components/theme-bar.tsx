'use client';

import { themes } from '@og-ui/tokens';
import { usePreviewTheme } from './theme-context';

/** Theme pills and a light/dark switch. Changes every preview on the page. */
export function ThemeBar({ compact }: { compact?: boolean }) {
  const { theme, mode, setTheme, setMode } = usePreviewTheme();
  return (
    <div className={compact ? 'd-themebar d-themebar--compact' : 'd-themebar'}>
      <div className="d-pills" role="group" aria-label="Preview theme">
        {themes.map((t) => (
          <button
            key={t.name}
            type="button"
            className="d-pill"
            aria-pressed={t.name === theme}
            onClick={() => setTheme(t.name)}
          >
            {t.label.split(' / ')[0]}
          </button>
        ))}
      </div>
      <div className="d-pills" role="group" aria-label="Preview mode">
        {(['light', 'dark'] as const).map((m) => (
          <button key={m} type="button" className="d-pill" aria-pressed={m === mode} onClick={() => setMode(m)}>
            {m === 'light' ? 'Light' : 'Dark'}
          </button>
        ))}
      </div>
    </div>
  );
}
