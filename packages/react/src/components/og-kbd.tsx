import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../util.js';

export type OgKbdProps = ComponentPropsWithoutRef<'kbd'>;

export const OgKbd = forwardRef<HTMLElement, OgKbdProps>(function OgKbd({ className, ...props }, ref) {
  return <kbd ref={ref} className={cx('og-kbd', className)} {...props} />;
});

export const Kbd = OgKbd;
