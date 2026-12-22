'use client';

import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgToolbarProps extends ComponentPropsWithoutRef<'div'> {
  /** Accessible name, e.g. "Drawing tools". */
  label: string;
  vertical?: boolean;
}

export type ToolbarProps = OgToolbarProps;

/** A floating strip of controls: one Tab stop, arrow keys move inside it (og-ui.js). */
export const OgToolbar = forwardRef<HTMLDivElement, OgToolbarProps>(function OgToolbar(
  { label, vertical, className, ...props },
  ref,
) {
  useOgUI();
  return (
    <div
      ref={ref}
      role="toolbar"
      aria-label={label}
      aria-orientation={vertical ? 'vertical' : undefined}
      className={cx('og-toolbar', className)}
      {...props}
    />
  );
});

export const OgToolbarSeparator = () => <span className="og-toolbar__separator" role="separator" />;

export const Toolbar = OgToolbar;
export const ToolbarSeparator = OgToolbarSeparator;
