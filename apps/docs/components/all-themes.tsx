'use client';

import { themes } from '@og-ui/tokens';
import { Preview } from './preview';
import { usePreviewTheme } from './theme-context';

/** The same snippet in every theme, in the site-wide mode. */
export function AllThemes({ html }: { html: string }) {
  const { mode } = usePreviewTheme();
  return (
    <div className="d-grid-themes">
      {themes.map((t) => (
        <section key={t.name} className="d-theme-tile" aria-label={t.label}>
          <h3 className="d-theme-tile__name">{t.label}</h3>
          <Preview html={html} theme={t.name} mode={mode} className="d-preview d-preview--tile" />
        </section>
      ))}
    </div>
  );
}
