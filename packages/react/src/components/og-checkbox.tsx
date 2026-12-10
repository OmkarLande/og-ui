import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgCheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type'> {
  label?: ReactNode;
  /** Shows the dash state. Sets the DOM property, which has no HTML attribute. */
  indeterminate?: boolean;
}

export type CheckboxProps = OgCheckboxProps;

export const OgCheckbox = forwardRef<HTMLInputElement, OgCheckboxProps>(function OgCheckbox(
  { label, indeterminate, className, ...props },
  ref,
) {
  const setRef = (el: HTMLInputElement | null) => {
    if (el) el.indeterminate = !!indeterminate;
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };
  return (
    <label className="og-check">
      <input ref={setRef} type="checkbox" className={cx('og-checkbox', className)} {...props} />
      {label}
    </label>
  );
});

export interface OgRadioProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type'> {
  label?: ReactNode;
}

export type RadioProps = OgRadioProps;

export const OgRadio = forwardRef<HTMLInputElement, OgRadioProps>(function OgRadio(
  { label, className, ...props },
  ref,
) {
  return (
    <label className="og-check">
      <input ref={ref} type="radio" className={cx('og-radio', className)} {...props} />
      {label}
    </label>
  );
});

export interface OgRadioGroupProps extends ComponentPropsWithoutRef<'fieldset'> {
  legend?: ReactNode;
  row?: boolean;
}

export type RadioGroupProps = OgRadioGroupProps;

export const OgRadioGroup = forwardRef<HTMLFieldSetElement, OgRadioGroupProps>(function OgRadioGroup(
  { legend, row, className, children, ...props },
  ref,
) {
  return (
    <fieldset ref={ref} className={cx('og-radio-group', row && 'og-radio-group--row', className)} {...props}>
      {legend && <legend className="og-label">{legend}</legend>}
      {children}
    </fieldset>
  );
});

export const Checkbox = OgCheckbox;
export const Radio = OgRadio;
export const RadioGroup = OgRadioGroup;
