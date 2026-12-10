'use client';

import { forwardRef, useId, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { OgField } from '../field.js';
import { cx, useOgUI } from '../util.js';

export interface OgSliderProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type'> {
  label?: ReactNode;
  hint?: ReactNode;
}

export type SliderProps = OgSliderProps;

export const OgSlider = forwardRef<HTMLInputElement, OgSliderProps>(function OgSlider(
  { label, hint, id, className, style, min = 0, max = 100, ...props },
  ref,
) {
  useOgUI();
  const autoId = useId();
  const sliderId = id ?? autoId;
  // og-ui.js keeps the fill in sync while dragging; this covers the first render and
  // controlled value changes that don't come from the user.
  const value = Number(props.value ?? props.defaultValue ?? (Number(min) + Number(max)) / 2);
  const span = Number(max) - Number(min);
  const pct = span ? ((value - Number(min)) / span) * 100 : 0;

  return (
    <OgField label={label} hint={hint} htmlFor={sliderId}>
      <input
        ref={ref}
        id={sliderId}
        type="range"
        min={min}
        max={max}
        className={cx('og-slider', className)}
        style={{ '--_value': `${pct}%`, ...style } as CSSProperties}
        {...props}
      />
    </OgField>
  );
});

export const Slider = OgSlider;
