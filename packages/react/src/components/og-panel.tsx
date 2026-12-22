'use client';

import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgPanelProps extends Omit<ComponentPropsWithoutRef<'aside'>, 'title'> {
  title: ReactNode;
  onClose: () => void;
  footer?: ReactNode;
  side?: 'left' | 'right';
  /** aria-label for the close button. */
  closeLabel?: string;
}

export type PanelProps = OgPanelProps;

/** Docked beside the page, which stays usable. Render it only while it's open. */
export const OgPanel = forwardRef<HTMLElement, OgPanelProps>(function OgPanel(
  { title, onClose, footer, side = 'right', closeLabel = 'Close', className, children, ...props },
  ref,
) {
  const titleId = useId();
  return (
    <aside
      ref={ref}
      aria-labelledby={titleId}
      className={cx('og-panel', side === 'left' && 'og-panel--left', className)}
      {...props}
    >
      <header className="og-panel__header">
        <h2 className="og-panel__title" id={titleId}>
          {title}
        </h2>
        <button type="button" className="og-panel__close" aria-label={closeLabel} onClick={onClose} />
      </header>
      <div className="og-panel__body">{children}</div>
      {footer && <footer className="og-panel__footer">{footer}</footer>}
    </aside>
  );
});

export const Panel = OgPanel;
