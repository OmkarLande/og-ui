import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { cx } from '../util.js';

export interface OgBeamProps extends ComponentPropsWithoutRef<'div'> {
  /** Animation duration in seconds. */
  duration?: number;
}

export type BeamProps = OgBeamProps;

export const OgBeam = forwardRef<HTMLDivElement, OgBeamProps>(function OgBeam(
  { duration, className, style, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('og-card og-beam', className)}
      style={duration ? ({ '--og-beam-duration': `${duration}s`, ...style } as CSSProperties) : style}
      {...props}
    />
  );
});

export const Beam = OgBeam;
