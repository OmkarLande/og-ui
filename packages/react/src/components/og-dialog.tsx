'use client';

import { forwardRef, useEffect, useId, useRef, type ComponentPropsWithoutRef, type ReactNode, type Ref } from 'react';
import { cx, useOgUI } from '../util.js';

function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (el: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as { current: T | null }).current = el;
    }
  };
}

export interface OgDialogProps extends Omit<ComponentPropsWithoutRef<'dialog'>, 'title' | 'open'> {
  open: boolean;
  /** Called with false when Esc, the close button, a [data-og-close] button or the backdrop closes it. */
  onOpenChange?: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  /** Render as a drawer from the right, or from the left / bottom. */
  drawer?: boolean | 'left' | 'bottom';
  /** aria-label for the close button. */
  closeLabel?: string;
}

export type DialogProps = OgDialogProps;

/**
 * A modal <dialog>: the browser traps focus, handles Esc and returns focus to the trigger.
 * Buttons inside with data-og-close close it; data-og-close="value" sets returnValue.
 */
export const OgDialog = forwardRef<HTMLDialogElement, OgDialogProps>(function OgDialog(
  { open, onOpenChange, title, description, footer, drawer, closeLabel = 'Close', className, children, onClose, ...props },
  ref,
) {
  useOgUI();
  const inner = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const el = inner.current;
    if (!el || el.open === open) return;
    if (open) el.showModal();
    else el.close();
  }, [open]);

  return (
    <dialog
      ref={mergeRefs(ref, inner)}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      className={cx(
        'og-dialog',
        drawer && 'og-drawer',
        typeof drawer === 'string' && `og-drawer--${drawer}`,
        className,
      )}
      onClose={(e) => {
        onClose?.(e);
        onOpenChange?.(false);
      }}
      {...props}
    >
      <header className="og-dialog__header">
        <div>
          <h2 className="og-dialog__title" id={titleId}>
            {title}
          </h2>
          {description && (
            <p className="og-dialog__description" id={descId}>
              {description}
            </p>
          )}
        </div>
        <button type="button" className="og-dialog__close" data-og-close="" aria-label={closeLabel} />
      </header>
      <div className="og-dialog__body">{children}</div>
      {footer && <footer className="og-dialog__footer">{footer}</footer>}
    </dialog>
  );
});

export const Dialog = OgDialog;
