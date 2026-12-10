import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../util.js';

export type OgProgressProps = ComponentPropsWithoutRef<'progress'>;

/** Leave out value for an indeterminate bar. Give it an aria-label. */
export const OgProgress = forwardRef<HTMLProgressElement, OgProgressProps>(function OgProgress(
  { className, max = 100, ...props },
  ref,
) {
  return <progress ref={ref} max={max} className={cx('og-progress', className)} {...props} />;
});

export const Progress = OgProgress;
