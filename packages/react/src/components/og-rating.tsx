'use client';

import { useId, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgRatingProps extends Omit<ComponentPropsWithoutRef<'fieldset'>, 'onChange' | 'defaultValue' | 'children'> {
  label: ReactNode;
  /** 1 to 5; 0 when there is no choice yet. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Form field name. */
  name?: string;
  required?: boolean;
}

export type RatingProps = OgRatingProps;

/** Give one to five stars. Native radios, so the browser handles the keyboard. */
export function OgRating({
  label,
  value,
  defaultValue,
  onValueChange,
  name,
  required,
  className,
  ...props
}: OgRatingProps) {
  const autoName = useId();
  return (
    <fieldset className={cx('og-rating', className)} {...props}>
      <legend className={cx('og-label', required && 'og-label--required')}>{label}</legend>
      {[1, 2, 3, 4, 5].map((n) => (
        <input
          key={n}
          type="radio"
          className="og-rating__star"
          name={name ?? autoName}
          value={n}
          required={required}
          aria-label={n === 1 ? '1 star' : `${n} stars`}
          {...(value === undefined ? { defaultChecked: n === defaultValue } : { checked: n === value })}
          onChange={() => onValueChange?.(n)}
        />
      ))}
    </fieldset>
  );
}

export interface OgRatingDisplayProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'> {
  /** 0 to 5, fractions allowed. */
  value: number;
}

export type RatingDisplayProps = OgRatingDisplayProps;

/** Shows a rating, such as an average. Pass aria-label to say it in other words. */
export function OgRatingDisplay({ value, className, style, ...props }: OgRatingDisplayProps) {
  return (
    <span
      role="img"
      aria-label={`${value} out of 5 stars`}
      className={cx('og-rating og-rating--display', className)}
      style={{ '--og-rating': value, ...style } as CSSProperties}
      {...props}
    />
  );
}

export const Rating = OgRating;
export const RatingDisplay = OgRatingDisplay;
