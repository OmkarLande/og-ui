'use client';

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgSegmentedOption<T extends string = string> {
  value: T;
  label: ReactNode;
  count?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export type SegmentedOption<T extends string = string> = OgSegmentedOption<T>;

export interface OgSegmentedProps<T extends string = string>
  extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange' | 'defaultValue'> {
  label: string;
  options: OgSegmentedOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  size?: 'sm';
}

export type SegmentedProps<T extends string = string> = OgSegmentedProps<T>;

export function OgSegmented<T extends string = string>({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  size,
  className,
  ...props
}: OgSegmentedProps<T>) {
  useOgUI();
  const root = useRef<HTMLDivElement>(null);
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? internal;
  const changeRef = useRef(onValueChange);
  changeRef.current = onValueChange;

  useEffect(() => {
    const el = root.current;
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<{ value?: string }>).detail.value as T | undefined;
      if (next === undefined) return;
      setInternal(next);
      changeRef.current?.(next);
    };
    el?.addEventListener('og-segmented-change', onChange);
    return () => el?.removeEventListener('og-segmented-change', onChange);
  }, []);

  return (
    <div
      ref={root}
      role="radiogroup"
      aria-label={label}
      className={cx('og-segmented', size && `og-segmented--${size}`, className)}
      data-og-segmented=""
      suppressHydrationWarning
      {...props}
    >
      {options.map((opt) => {
        const checked = opt.value === current;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            disabled={opt.disabled}
            data-value={opt.value}
            className="og-segmented__item"
          >
            {opt.icon}
            <span>{opt.label}</span>
            {opt.count !== undefined && <span className="og-segmented__count">{opt.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

export const Segmented = OgSegmented;
