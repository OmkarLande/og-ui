'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgTooltipProps extends ComponentPropsWithoutRef<'span'> {
  content: string;
  side?: 'top' | 'bottom';
  children: ReactNode;
}

export type TooltipProps = OgTooltipProps;

/** Decorative hover/focus tooltip. Ensure the trigger inside has an accessible name (e.g. aria-label). */
export const OgTooltip = forwardRef<HTMLSpanElement, OgTooltipProps>(function OgTooltip(
  { content, side = 'top', className, children, ...props },
  ref,
) {
  useOgUI();
  return (
    <span
      ref={ref}
      className={cx('og-tooltip', className)}
      data-tip={content}
      data-tip-side={side === 'bottom' ? 'bottom' : undefined}
      {...props}
    >
      {children}
    </span>
  );
});

export const Tooltip = OgTooltip;
