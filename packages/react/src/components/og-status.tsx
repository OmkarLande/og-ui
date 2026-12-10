import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx, type OgStatusVariant } from '../util.js';

export interface OgStatusProps extends ComponentPropsWithoutRef<'span'> {
  variant?: OgStatusVariant;
  pulse?: boolean;
  pill?: boolean;
}

export type StatusProps = OgStatusProps;

export const OgStatus = forwardRef<HTMLSpanElement, OgStatusProps>(function OgStatus(
  { variant, pulse, pill, className, children, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx(
        'og-status',
        variant && `og-status--${variant}`,
        pulse && 'og-status--pulse',
        pill && 'og-status--pill',
        className,
      )}
      {...props}
    >
      <span className="og-status__dot" aria-hidden="true" />
      {children !== undefined && <span className="og-status__label">{children}</span>}
    </span>
  );
});

export const Status = OgStatus;
