import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { cx, type OgStatusVariant } from '../util.js';

export interface OgRingProps extends ComponentPropsWithoutRef<'div'> {
  /** What it measures, for screen readers. */
  label: string;
  value: number;
  max?: number;
  /** "progressbar" for a task that is running, "meter" for a level such as disk space or a score. */
  role?: 'progressbar' | 'meter';
  variant?: OgStatusVariant;
  size?: 'sm' | 'lg';
}

export type RingProps = OgRingProps;

/** A circular gauge. Shows the percentage in the middle, or its children. */
export const OgRing = forwardRef<HTMLDivElement, OgRingProps>(function OgRing(
  { label, value, max = 100, role = 'progressbar', variant, size, className, style, children, ...props },
  ref,
) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      ref={ref}
      role={role}
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cx('og-ring', variant && `og-ring--${variant}`, size && `og-ring--${size}`, className)}
      style={{ '--og-ring': percent, ...style } as CSSProperties}
      {...props}
    >
      {children ?? `${Math.round(percent)}%`}
    </div>
  );
});

export const Ring = OgRing;
