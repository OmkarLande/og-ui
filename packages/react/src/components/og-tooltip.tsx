'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgTooltipProps extends ComponentPropsWithoutRef<'span'> {
  content: string;
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** Shown after the text, e.g. "Ctrl+C". Also set aria-keyshortcuts on the trigger. */
  keys?: string;
  children: ReactNode;
}

export type TooltipProps = OgTooltipProps;

/** Decorative hover/focus tooltip. Ensure the trigger inside has an accessible name (e.g. aria-label). */
export const OgTooltip = forwardRef<HTMLSpanElement, OgTooltipProps>(function OgTooltip(
  { content, side = 'top', keys, className, children, ...props },
  ref,
) {
  useOgUI();
  return (
    <span
      ref={ref}
      className={cx('og-tooltip', className)}
      data-tip={content}
      data-tip-keys={keys}
      data-tip-side={side === 'top' ? undefined : side}
      {...props}
    >
      {children}
    </span>
  );
});

export const Tooltip = OgTooltip;
