'use client';

import { useEffect, useId, useRef, type CSSProperties } from 'react';
import { initOgUI } from '@og-ui/core/og-ui.js';
import { withIds } from '../lib/components';
import { usePreviewTheme } from './theme-context';

/**
 * A themed frame rendering an HTML snippet from lib/components.ts (our own content).
 * Follows the site-wide theme, mode, accent, backdrop and density unless overridden.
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

  useEffect(() => {
    if (ref.current) initOgUI(ref.current);
  }, [html]);

  const style: CSSProperties & Record<string, string> = {};
  if (followControls && site.accent) {
    style['--og-accent'] = site.accent;
    if (site.accentContrast) style['--og-accent-contrast'] = site.accentContrast;
  }
  if (followControls && site.backdrop === 'photo') {
    style['--og-backdrop-photo'] = "url('/images/hero-mountain.jpg')";
  }

  return (
    <div
      ref={ref}
      className={className ?? 'd-preview'}
      data-og-theme={theme ?? site.theme}
      data-og-mode={mode ?? site.mode}
      data-og-density={followControls ? site.density : undefined}
      data-og-backdrop={followControls && site.backdrop !== 'theme' ? site.backdrop : undefined}
      style={Object.keys(style).length ? style : undefined}
      dangerouslySetInnerHTML={{ __html: withIds(html, id) }}
    />
  );
}
