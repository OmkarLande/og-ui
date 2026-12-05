'use client';

import { useEffect, useId, useRef } from 'react';
import { initOgUI } from '@og-ui/core/og-ui.js';
import { withIds } from '../lib/components';
import { usePreviewTheme } from './theme-context';

/**
 * A themed frame rendering an HTML snippet from lib/components.ts (our own content).
 * Follows the site-wide theme unless `theme` is given.
 */
export function Preview({ html, theme, mode, className }: { html: string; theme?: string; mode?: string; className?: string }) {
  const site = usePreviewTheme();
  const ref = useRef<HTMLDivElement>(null);
  const id = 'p' + useId().replace(/[^a-zA-Z0-9]/g, '');
  useEffect(() => {
    if (ref.current) initOgUI(ref.current);
  }, [html]);
  return (
    <div
      ref={ref}
      className={className ?? 'd-preview'}
      data-og-theme={theme ?? site.theme}
      data-og-mode={mode ?? site.mode}
      dangerouslySetInnerHTML={{ __html: withIds(html, id) }}
    />
  );
}
