'use client';

import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { OgField } from '../field.js';
import { cx } from '../util.js';

export interface OgSelectProps extends ComponentPropsWithoutRef<'select'> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
}

export type SelectProps = OgSelectProps;

export const OgSelect = forwardRef<HTMLSelectElement, OgSelectProps>(function OgSelect(
  { label, hint, error, invalid, required, id, className, 'aria-describedby': describedBy, ...props },
  ref,
) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const hintId = `${selectId}-hint`;
  const errorId = `${selectId}-error`;
  const hasError = Boolean(error) || Boolean(invalid) || props['aria-invalid'] === true || props['aria-invalid'] === 'true';
  const ariaDescribedBy = [describedBy, error ? errorId : hint ? hintId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <OgField label={label} hint={hint} error={error} required={required} htmlFor={selectId} hintId={hintId} errorId={errorId}>
      <span className={cx('og-select', className)}>
        <select
          ref={ref}
          id={selectId}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={ariaDescribedBy}
          {...props}
        />
      </span>
    </OgField>
  );
});

export const Select = OgSelect;
