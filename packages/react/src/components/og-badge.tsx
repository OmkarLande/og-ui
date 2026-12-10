import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx, type OgPalette, type OgStatusVariant } from '../util.js';

export interface OgBadgeProps extends ComponentPropsWithoutRef<'span'> {
  variant?: OgStatusVariant | OgPalette;
  /** Filled. Documented for variant="accent". */
  solid?: boolean;
}

export type BadgeProps = OgBadgeProps;

export const OgBadge = forwardRef<HTMLSpanElement, OgBadgeProps>(function OgBadge(
  { variant, solid, className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx('og-badge', variant && `og-badge--${variant}`, solid && 'og-badge--solid', className)}
      {...props}
    />
  );
});

export const Badge = OgBadge;
