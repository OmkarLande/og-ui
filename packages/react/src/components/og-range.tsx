'use client';

import { forwardRef, useId, useState, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgRangeProps
  extends Omit<ComponentPropsWithoutRef<'div'>, 'defaultValue' | 'onChange' | 'children'> {
  label: ReactNode;
  min?: number;
  max?: number;
  step?: number;
  /** The low and the high value. */
  value?: readonly [number, number];
  defaultValue?: readonly [number, number];
  onValueChange?: (value: [number, number]) => void;
  /** How much there is in each equal part of the range; drawn as bars above it. */
  histogram?: readonly number[];
  /** For the values shown below and read out, e.g. (n) => `$${n}`. */
  formatValue?: (value: number) => string;
  /** Names of the two handles, for screen readers. */
  minLabel?: string;
  maxLabel?: string;
  /** Both inputs get this name, so a form sends the low value, then the high one. */
  name?: string;
  disabled?: boolean;
}

export type RangeProps = OgRangeProps;

/** Pick a low and a high value. Two native range inputs, whose handles can't cross. */
export const OgRange = forwardRef<HTMLDivElement, OgRangeProps>(function OgRange(
  {
    label,
    min = 0,
    max = 100,
    step = 1,
    value,
    defaultValue = [min, max],
    onValueChange,
    histogram,
    formatValue = String,
    minLabel = 'Minimum',
    maxLabel = 'Maximum',
    name,
    disabled,
    className,
    style,
    ...props
  },
  ref,
) {
  useOgUI();
  const labelId = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  // og-ui.js does the same while dragging; this covers the first render and values set by the app.
  const [from, to] = current.map((v) => (max === min ? 0 : (v - min) / (max - min))) as [number, number];
  const tallest = Math.max(1, ...(histogram ?? []));

  const handle = (i: 0 | 1) => (
    <input
      type="range"
      className="og-range__input"
      min={min}
      max={max}
      step={step}
      name={name}
      disabled={disabled}
      aria-label={i ? maxLabel : minLabel}
      aria-valuetext={formatValue(current[i])}
      value={current[i]}
      onChange={(event) => {
        // og-ui.js has already stopped the handle at the other one.
        const moved = event.target.valueAsNumber;
        const next: [number, number] = i ? [current[0], moved] : [moved, current[1]];
        setInner(next);
        onValueChange?.(next);
      }}
    />
  );

  return (
    <div className="og-field">
      <span className="og-label" id={labelId}>
        {label}
      </span>
      <div
        ref={ref}
        role="group"
        aria-labelledby={labelId}
        className={cx('og-range', className)}
        style={{ '--_from': from, '--_to': to, ...style } as CSSProperties}
        {...props}
      >
        {histogram && (
          <div className="og-range__histogram" aria-hidden="true">
            {histogram.map((count, i) => {
              const middle = (i + 0.5) / histogram.length;
              return (
                <span
                  key={i}
                  className="og-range__bar"
                  data-in-range={middle >= from && middle <= to ? '' : undefined}
                  style={{ height: `${(count / tallest) * 100}%` }}
                />
              );
            })}
          </div>
        )}
        {handle(0)}
        {handle(1)}
        <div className="og-range__values" aria-hidden="true">
          <span>{formatValue(current[0])}</span>
          <span>{formatValue(current[1])}</span>
        </div>
      </div>
    </div>
  );
});

export const Range = OgRange;
