import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../util.js';

export interface OgSurfaceProps extends ComponentPropsWithoutRef<'div'> {
  /** Material variant: raised (default), inset, or overlay. */
  variant?: 'raised' | 'inset' | 'overlay';
}

export type SurfaceProps = OgSurfaceProps;

export const OgSurface = forwardRef<HTMLDivElement, OgSurfaceProps>(function OgSurface(
  { variant = 'raised', className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('og-surface', variant !== 'raised' && `og-surface--${variant}`, className)}
      {...props}
    />
  );
});

export const Surface = OgSurface;
