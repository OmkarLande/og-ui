'use client';

import { forwardRef, useEffect, useId, useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { initOgUI } from '@og-ui/core/og-ui.js';
import { OgField } from '../field.js';
import { cx } from '../util.js';

export interface OgNumberInputProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type'> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Names of the two buttons, e.g. "Fewer seats" and "More seats". */
  decreaseLabel?: string;
  increaseLabel?: string;
}

export type NumberInputProps = OgNumberInputProps;

/** A native number input with a minus and a plus button. */
export const OgNumberInput = forwardRef<HTMLInputElement, OgNumberInputProps>(function OgNumberInput(
  {
    label,
    hint,
    error,
    decreaseLabel = 'Decrease',
    increaseLabel = 'Increase',
    required,
    id,
    className,
    'aria-describedby': describedBy,
    ...props
  },
  ref,
) {
  const box = useRef<HTMLDivElement>(null);
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  // og-ui.js runs the buttons and disables them at the limits, also after the app changes the value or a limit.
  useEffect(() => initOgUI(box.current?.parentElement ?? undefined), [
    props.value,
    props.min,
    props.max,
    props.step,
    props.disabled,
    props.readOnly,
  ]);

  return (
    <OgField label={label} hint={hint} error={error} required={required} htmlFor={inputId} hintId={hintId} errorId={errorId}>
      <div ref={box} className={cx('og-number-input', className)}>
        <button
          type="button"
          className="og-number-input__button"
          data-og-step="-1"
          tabIndex={-1}
          aria-label={decreaseLabel}
        />
        <input
          ref={ref}
          id={inputId}
          type="number"
          required={required}
          className="og-number-input__field"
          aria-invalid={error ? true : undefined}
          aria-describedby={cx(describedBy, error ? errorId : hint ? hintId : undefined) || undefined}
          {...props}
        />
        <button
          type="button"
          className="og-number-input__button"
          data-og-step="1"
          tabIndex={-1}
          aria-label={increaseLabel}
        />
      </div>
    </OgField>
  );
});

export const NumberInput = OgNumberInput;
