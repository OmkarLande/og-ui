import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx, type OgStatusVariant } from '../util.js';

export interface OgSparklineProps extends Omit<ComponentPropsWithoutRef<'svg'>, 'children'> {
  data: readonly number[];
  /** What the line shows, in words: "Signups, last 6 weeks: up from 12 to 31". */
  label: string;
  variant?: OgStatusVariant;
  /** Fill the width. */
  block?: boolean;
}

export type SparklineProps = OgSparklineProps;

/** A small trend line for a stat or a table row. */
export const OgSparkline = forwardRef<SVGSVGElement, OgSparklineProps>(function OgSparkline(
  { data, label, variant, block, className, ...props },
  ref,
) {
  const last = data.length - 1;
  const low = data.length ? Math.min(...data) : 0;
  const span = data.length ? Math.max(...data) - low : 0;
  return (
    <svg
      ref={ref}
      // A side of 0 would draw nothing: a flat line, or a single value, gets a box of 1 around it.
      viewBox={`0 ${span ? low : low - 0.5} ${last > 0 ? last : 1} ${span || 1}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={label}
      className={cx('og-sparkline', variant && `og-sparkline--${variant}`, block && 'og-sparkline--block', className)}
      {...props}
    >
      <polyline className="og-sparkline__line" points={data.map((value, i) => `${i},${value}`).join(' ')} />
      {data.length > 0 && <path className="og-sparkline__end" d={`M${last} ${data[last]}h0`} />}
    </svg>
  );
});

export const Sparkline = OgSparkline;
