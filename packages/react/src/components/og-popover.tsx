'use client';

import { cloneElement, forwardRef, useId, type ComponentPropsWithoutRef, type ReactElement } from 'react';
import { cx, useOgUI } from '../util.js';

type Trigger = ReactElement<{ popoverTarget?: string }>;

export interface OgPopoverProps extends ComponentPropsWithoutRef<'div'> {
  /** The button that opens it, e.g. <OgButton>Share</OgButton>. */
  trigger: Trigger;
}

export type PopoverProps = OgPopoverProps;

export const OgPopover = forwardRef<HTMLDivElement, OgPopoverProps>(function OgPopover(
  { trigger, className, id, ...props },
  ref,
) {
  useOgUI();
  const autoId = useId();
  const popId = id ?? autoId;
  return (
    <>
      {cloneElement(trigger, { popoverTarget: popId })}
      <div ref={ref} popover="auto" id={popId} className={cx('og-popover', className)} {...props} />
    </>
  );
});

export const Popover = OgPopover;
