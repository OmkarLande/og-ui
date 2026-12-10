import type { ReactNode } from 'react';
import { cx } from './util.js';

export interface OgFieldProps {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean | undefined;
  htmlFor?: string | undefined;
  hintId?: string | undefined;
  errorId?: string | undefined;
  children: ReactNode;
}

/** Wraps a form control in og-field with an accessible label, hint, and error message. */
export function OgField({ label, hint, error, required, htmlFor, hintId, errorId, children }: OgFieldProps) {
  if (!label && !hint && !error) return <>{children}</>;
  return (
    <div className="og-field">
      {label && (
        <label htmlFor={htmlFor} className={cx('og-label', required && 'og-label--required')}>
          {label}
        </label>
      )}
      {children}
      {error ? (
        <span id={errorId} role="alert" className="og-hint og-hint--error">
          {error}
        </span>
      ) : (
        hint && (
          <span id={hintId} className="og-hint">
            {hint}
          </span>
        )
      )}
    </div>
  );
}
