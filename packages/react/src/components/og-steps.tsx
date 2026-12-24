'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgStepsProps extends ComponentPropsWithoutRef<'ol'> {
  label?: string;
}

export type StepsProps = OgStepsProps;

/** What an agent did or is doing. For progress through a fixed set of stages, use OgStepper. */
export const OgSteps = forwardRef<HTMLOListElement, OgStepsProps>(function OgSteps(
  { label = 'What the agent did', className, ...props },
  ref,
) {
  useOgUI();
  return <ol ref={ref} aria-label={label} aria-live="polite" className={cx('og-steps', className)} {...props} />;
});

const STATES = { done: 'Done', running: 'Running', waiting: 'Needs approval', failed: 'Failed' };

export interface OgStepProps extends Omit<ComponentPropsWithoutRef<'li'>, 'title'> {
  status: keyof typeof STATES;
  title: ReactNode;
  /** The state in words, e.g. "Done in 1.2s". Defaults to the status. */
  state?: ReactNode;
  /** Detail that opens under the step. */
  children?: ReactNode;
  defaultOpen?: boolean;
  /** Shown while the status is "waiting". */
  onApprove?: () => void;
  onDecline?: () => void;
  approveLabel?: string;
  declineLabel?: string;
}

export type StepProps = OgStepProps;

export const OgStep = forwardRef<HTMLLIElement, OgStepProps>(function OgStep(
  {
    status,
    title,
    state = STATES[status],
    defaultOpen,
    onApprove,
    onDecline,
    approveLabel = 'Approve',
    declineLabel = 'Decline',
    className,
    children,
    ...props
  },
  ref,
) {
  const row = (
    <>
      <span className="og-steps__title">{title}</span>
      <span className="og-steps__state">{state}</span>
    </>
  );
  return (
    <li ref={ref} tabIndex={-1} data-status={status} className={cx('og-steps__item', className)} {...props}>
      {children ? (
        <details open={defaultOpen}>
          <summary className="og-steps__row" aria-atomic="true">
            {row}
          </summary>
          <div className="og-steps__detail">{children}</div>
        </details>
      ) : (
        <div className="og-steps__row" aria-atomic="true">
          {row}
        </div>
      )}
      {status === 'waiting' && (onApprove || onDecline) && (
        <div className="og-steps__actions">
          {onApprove && (
            <button type="button" className="og-button og-button--primary og-button--sm" onClick={onApprove}>
              {approveLabel}
            </button>
          )}
          {onDecline && (
            <button type="button" className="og-button og-button--ghost og-button--sm" onClick={onDecline}>
              {declineLabel}
            </button>
          )}
        </div>
      )}
    </li>
  );
});

export const Steps = OgSteps;
export const Step = OgStep;
