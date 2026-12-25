'use client';

import { useEffect, useId, useRef, type CSSProperties } from 'react';
import { initOgUI } from '@og-ui/core/og-ui.js';
import { resolvePreviewAccent, usePreviewTheme, type Mode } from './theme-context';

/**
 * A themed frame rendering an HTML snippet from lib/components.ts.
 * Follows the site-wide theme, mode, accent, page colours, backdrop and density unless overridden.
 */
export function Preview({
  html,
  theme,
  mode,
  className,
  followControls = true,
}: {
  html: string;
  theme?: string;
  mode?: string;
  className?: string;
  followControls?: boolean;
}) {
  const site = usePreviewTheme();
  const ref = useRef<HTMLDivElement>(null);
  const id = 'p' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const activeTheme = theme ?? site.theme;
  const activeMode = (mode ?? site.mode) as Mode;

  useEffect(() => {
    if (ref.current) initOgUI(ref.current);
  }, [html]);

  const style: CSSProperties & Record<string, string> = {};
  if (followControls) {
    const resolved = resolvePreviewAccent(site.accent, site.accentContrast, activeMode);
    if (resolved) {
      style['--og-accent'] = resolved.color;
      style['--og-accent-contrast'] = resolved.contrast;
    }
  }
  if (followControls && site.light) style['--og-light'] = site.light;
  if (followControls && site.dark) style['--og-dark'] = site.dark;
  if (followControls && site.backdrop === 'photo') {
    style['--og-backdrop-photo'] = "url('/images/hero-mountain.jpg')";
  }

  return (
    <div
      ref={ref}
      className={className ?? 'd-preview'}
      data-og-theme={activeTheme}
      data-og-mode={activeMode}
      data-og-density={followControls ? site.density : undefined}
      data-og-backdrop={followControls && site.backdrop !== 'theme' ? site.backdrop : undefined}
      style={Object.keys(style).length ? style : undefined}
      // An example's form must not leave the page: it clears instead.
      onSubmit={(e) => {
        e.preventDefault();
        (e.target as HTMLFormElement).reset();
      }}
      dangerouslySetInnerHTML={{ __html: html.replaceAll('{id}', id) }}
    />
  );
}
