import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../util.js';

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
  </svg>
);

const AlertIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M8 4v4.5M8 11.5h.01" />
  </svg>
);

export interface OgStepperStep {
  title: ReactNode;
  meta?: ReactNode;
  status: 'complete' | 'current' | 'error' | 'pending';
  onClick?: () => void;
  disabled?: boolean;
}

export type StepperStep = OgStepperStep;

export interface OgStepperProps extends ComponentPropsWithoutRef<'ol'> {
  steps: OgStepperStep[];
  vertical?: boolean;
  label?: string;
}

export type StepperProps = OgStepperProps;

export const OgStepper = forwardRef<HTMLOListElement, OgStepperProps>(function OgStepper(
  { steps, vertical, label = 'Steps', className, ...props },
  ref,
) {
  return (
    <ol
      ref={ref}
      aria-label={label}
      className={cx('og-stepper', vertical && 'og-stepper--vertical', className)}
      {...props}
    >
      {steps.map((step, i) => {
        const glyph = step.status === 'complete' ? <CheckIcon /> : step.status === 'error' ? <AlertIcon /> : String(i + 1);
        const body = (
          <>
            <span className="og-stepper__marker" aria-hidden="true">
              {glyph}
            </span>
            <div className="og-stepper__content">
              <span className="og-stepper__title">{step.title}</span>
              {step.meta && <span className="og-stepper__meta">{step.meta}</span>}
            </div>
          </>
        );
        return (
          <li
            key={i}
            className="og-stepper__item"
            data-status={step.status}
            aria-current={step.status === 'current' ? 'step' : undefined}
          >
            {step.onClick ? (
              <button
                type="button"
                className="og-stepper__trigger"
                disabled={step.disabled}
                onClick={step.onClick}
              >
                {body}
              </button>
            ) : (
              body
            )}
          </li>
        );
      })}
    </ol>
  );
});

export const Stepper = OgStepper;
