'use client';

import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { OgField } from '../field.js';
import { cx, useOgUI } from '../util.js';

export interface OgOtpProps extends Omit<ComponentPropsWithoutRef<'input'>, 'maxLength' | 'size'> {
  /** Number of characters. */
  length?: number;
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

export type OtpProps = OgOtpProps;

/** A one-time code: one real input over a row of boxes. Takes digits only. For letters, pass inputMode="text" and your own pattern. */
export const OgOtp = forwardRef<HTMLInputElement, OgOtpProps>(function OgOtp(
  { length = 6, label, hint, error, required, id, className, 'aria-describedby': describedBy, ...props },
  ref,
) {
  useOgUI();
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  return (
    <OgField label={label} hint={hint} error={error} required={required} htmlFor={inputId} hintId={hintId} errorId={errorId}>
      <div className={cx('og-otp', className)}>
        <input
          ref={ref}
          id={inputId}
          required={required}
          className="og-otp__input"
          inputMode="numeric"
          autoComplete="one-time-code"
          spellCheck={false}
          pattern={`[0-9]{${length}}`}
          maxLength={length}
          aria-invalid={error ? true : undefined}
          aria-describedby={cx(describedBy, error ? errorId : hint ? hintId : undefined) || undefined}
          {...props}
        />
        {Array.from({ length }, (_, i) => (
          <span key={i} className="og-otp__box" aria-hidden="true" />
        ))}
      </div>
    </OgField>
  );
});

export const Otp = OgOtp;
