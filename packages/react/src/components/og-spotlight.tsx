'use client';

import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgSpotlightProps extends ComponentPropsWithoutRef<'div'> {
  /** Spotlight radius size (CSS length, e.g. "280px"). */
  size?: string;
}

export type SpotlightProps = OgSpotlightProps;

export const OgSpotlight = forwardRef<HTMLDivElement, OgSpotlightProps>(function OgSpotlight(
  { size, className, style, ...props },
  ref,
) {
  useOgUI();
  return (
    <div
      ref={ref}
      className={cx('og-card og-spotlight', className)}
      style={size ? ({ '--og-spot-size': size, ...style } as CSSProperties) : style}
      {...props}
    />
  );
});

export const Spotlight = OgSpotlight;
