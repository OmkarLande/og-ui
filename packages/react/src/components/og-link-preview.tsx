'use client';

import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgLinkPreviewProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  children: ReactNode;
  /** The picture shown on hover and focus: your <img> (with width, height and alt="") or next/image. It is decoration. */
  preview: ReactNode;
  /** Card width in px. Default 240. */
  width?: number;
}

export type LinkPreviewProps = OgLinkPreviewProps;

/**
 * A link that shows a preview picture above it on hover and keyboard focus. The link text must make sense on its
 * own; the picture is hidden from screen readers. Touch screens just get the link.
 */
export function OgLinkPreview({ children, preview, width = 240, className, style, ...props }: OgLinkPreviewProps) {
  useOgUI();
  return (
    <a
      className={cx('og-link', 'og-link-preview', className)}
      style={{ '--og-lp-width': `${width}px`, ...style } as CSSProperties}
      suppressHydrationWarning
      {...props}
    >
      {children}
      <span className="og-link-preview__card" aria-hidden="true">
        {preview}
      </span>
    </a>
  );
}

export const LinkPreview = OgLinkPreview;
