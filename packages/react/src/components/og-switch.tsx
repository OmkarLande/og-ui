import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgSwitchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'role'> {
  label?: ReactNode;
}

export type SwitchProps = OgSwitchProps;

export const OgSwitch = forwardRef<HTMLInputElement, OgSwitchProps>(function OgSwitch(
  { label, className, ...props },
  ref,
) {
  return (
    <label className="og-check">
      <input ref={ref} type="checkbox" role="switch" className={cx('og-switch', className)} {...props} />
      {label}
    </label>
  );
});

export const Switch = OgSwitch;
