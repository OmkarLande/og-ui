import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, type OgStatusVariant } from '../util.js';

export interface OgAlertProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  variant?: OgStatusVariant;
  title?: ReactNode;
}

export type AlertProps = OgAlertProps;

/** role="status" by default; pass role="alert" only for urgent errors. */
export const OgAlert = forwardRef<HTMLDivElement, OgAlertProps>(function OgAlert(
  { variant, title, className, children, role = 'status', ...props },
  ref,
) {
  return (
    <div ref={ref} role={role} className={cx('og-alert', variant && `og-alert--${variant}`, className)} {...props}>
      {title && <p className="og-alert__title">{title}</p>}
      {children && <p className="og-alert__description">{children}</p>}
    </div>
  );
});

export const Alert = OgAlert;
