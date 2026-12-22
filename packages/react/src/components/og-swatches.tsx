'use client';

import { useId, type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { cx } from '../util.js';

export interface OgSwatch {
  /** Any CSS colour. */
  value: string;
  /** Its name, for screen readers and the browser's own tooltip. */
  label: string;
}

export interface OgSwatchesProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange' | 'defaultValue'> {
  label: string;
  options: readonly OgSwatch[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export type SwatchesProps = OgSwatchesProps;

/** Pick one colour. Native radios, so the browser handles the keyboard. */
export function OgSwatches({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: OgSwatchesProps) {
  const name = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cx('og-swatches', className)} {...props}>
      {options.map((o) => (
        <input
          key={o.value}
          type="radio"
          name={name}
          className="og-swatches__item"
          aria-label={o.label}
          title={o.label}
          style={{ '--og-swatch': o.value } as CSSProperties}
          {...(value === undefined ? { defaultChecked: o.value === defaultValue } : { checked: o.value === value })}
          onChange={() => onValueChange?.(o.value)}
        />
      ))}
    </div>
  );
}

export const Swatches = OgSwatches;
