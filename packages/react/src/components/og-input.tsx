'use client';

import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { OgField } from '../field.js';
import { cx } from '../util.js';

export interface OgInputProps extends ComponentPropsWithoutRef<'input'> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
}

export type InputProps = OgInputProps;

export const OgInput = forwardRef<HTMLInputElement, OgInputProps>(function OgInput(
  { label, hint, error, invalid, required, id, className, 'aria-describedby': describedBy, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(error) || Boolean(invalid) || props['aria-invalid'] === true || props['aria-invalid'] === 'true';
  const ariaDescribedBy = [describedBy, error ? errorId : hint ? hintId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <OgField label={label} hint={hint} error={error} required={required} htmlFor={inputId} hintId={hintId} errorId={errorId}>
      <input
        ref={ref}
        id={inputId}
        required={required}
        className={cx('og-input', className)}
        aria-invalid={hasError || undefined}
        aria-describedby={ariaDescribedBy}
        {...props}
      />
    </OgField>
  );
});

export interface OgTextareaProps extends ComponentPropsWithoutRef<'textarea'> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
}

export type TextareaProps = OgTextareaProps;

export const OgTextarea = forwardRef<HTMLTextAreaElement, OgTextareaProps>(function OgTextarea(
  { label, hint, error, invalid, required, id, className, 'aria-describedby': describedBy, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(error) || Boolean(invalid) || props['aria-invalid'] === true || props['aria-invalid'] === 'true';
  const ariaDescribedBy = [describedBy, error ? errorId : hint ? hintId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <OgField label={label} hint={hint} error={error} required={required} htmlFor={inputId} hintId={hintId} errorId={errorId}>
      <textarea
        ref={ref}
        id={inputId}
        required={required}
        className={cx('og-input og-input--multiline', className)}
        aria-invalid={hasError || undefined}
        aria-describedby={ariaDescribedBy}
        {...props}
      />
    </OgField>
  );
});

export const Input = OgInput;
export const Textarea = OgTextarea;
