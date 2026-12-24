'use client';

import { forwardRef, useEffect, useId, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgCopyFieldProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'onCopy'> {
  value: string;
  label?: ReactNode;
  hint?: ReactNode;
  secret?: boolean;
  defaultRevealed?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  onCopy?: (value: string) => void;
}

export type CopyFieldProps = OgCopyFieldProps;

export const OgCopyField = forwardRef<HTMLDivElement, OgCopyFieldProps>(function OgCopyField(
  {
    value,
    label,
    hint,
    secret = false,
    defaultRevealed = false,
    copyLabel = 'Copy',
    copiedLabel = 'Copied',
    onCopy,
    className,
    ...props
  },
  ref,
) {
  useOgUI();
  const [revealed, setRevealed] = useState(defaultRevealed);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);
  const labelId = useId();
  const masked = secret && !revealed;

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(value);
    } catch {
      /* fallback when clipboard API is unavailable */
    }
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    onCopy?.(value);
  };

  const field = (
    <div
      ref={ref}
      className={cx('og-copy-field', secret && 'og-copy-field--secret', className)}
      data-masked={masked ? '' : undefined}
      suppressHydrationWarning
      {...props}
    >
      <code className="og-copy-field__value" aria-labelledby={label ? labelId : undefined}>
        {masked ? '•'.repeat(Math.min(Math.max(value.length, 8), 24)) : value}
      </code>
      <div className="og-copy-field__actions">
        {secret && (
          <button
            type="button"
            className="og-copy-field__button"
            data-og-reveal=""
            aria-label={revealed ? 'Hide value' : 'Reveal value'}
            aria-pressed={revealed}
            onClick={(e) => {
              e.preventDefault(); // tells og-ui.js not to toggle it back
              setRevealed((r) => !r);
            }}
          />
        )}
        <button
          type="button"
          className="og-copy-field__button"
          data-og-copy={value}
          data-copied={copied ? '' : undefined}
          aria-label={copied ? copiedLabel : copyLabel}
          onClick={copy}
        >
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
    </div>
  );

  if (!label && !hint) return field;
  return (
    <div className="og-field">
      {label && (
        <span className="og-label" id={labelId}>
          {label}
        </span>
      )}
      {field}
      {hint && <span className="og-hint">{hint}</span>}
    </div>
  );
});

export const CopyField = OgCopyField;
