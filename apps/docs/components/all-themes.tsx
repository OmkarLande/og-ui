'use client';

import { themes } from '@og-ui/tokens';
import { Preview } from './preview';
import { usePreviewTheme } from './theme-context';

export type TileLayout = 'grid' | 'wide' | 'full';

/** The same snippet in every theme, in the site-wide mode. */
export function AllThemes({
  html,
  tileHtml,
  layout = 'grid',
}: {
  html: string;
  tileHtml?: string;
  layout?: TileLayout;
}) {
  const { theme: activeTheme, mode, setTheme } = usePreviewTheme();
  const snippet = tileHtml ?? html;

  return (
    <div className={`d-grid-themes d-grid-themes--${layout}`}>
      {themes.map((t) => (
        <section key={t.name} className="d-theme-tile" aria-label={t.label}>
          <div className="d-theme-tile__head">
            <button
              type="button"
              className="d-theme-tile__btn"
              aria-pressed={t.name === activeTheme}
              onClick={() => setTheme(t.name)}
            >
              <span className="d-theme-tile__name">{t.label}</span>
              <span className="d-theme-tile__desc">{t.description}</span>
            </button>
          </div>
          <Preview
            html={snippet}
            theme={t.name}
            mode={mode}
            followControls={false}
            className="d-preview d-preview--tile"
          />
        </section>
      ))}
    </div>
  );
}
