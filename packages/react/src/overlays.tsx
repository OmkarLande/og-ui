import {
  cloneElement,
  forwardRef,
  useEffect,
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { cx, useOgUI } from './util.js';

function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (el: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as { current: T | null }).current = el;
    }
  };
}

// ---------------------------------------------------------------------------
// Dialog and drawer

export interface DialogProps extends Omit<ComponentPropsWithoutRef<'dialog'>, 'title' | 'open'> {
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

/**
 * A modal <dialog>: the browser traps focus, handles Esc and returns focus to the trigger.
 * Buttons inside with data-og-close close it; data-og-close="value" sets returnValue.
 */
export const Dialog = forwardRef<HTMLDialogElement, DialogProps>(function Dialog(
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

// ---------------------------------------------------------------------------
// Popover and menu (native popover API: light dismiss, Esc, top layer, focus return)

type Trigger = ReactElement<{ popoverTarget?: string; 'aria-haspopup'?: 'menu' }>;

export interface PopoverProps extends ComponentPropsWithoutRef<'div'> {
  /** The button that opens it, e.g. <Button>Share</Button>. */
  trigger: Trigger;
}

export const Popover = forwardRef<HTMLDivElement, PopoverProps>(function Popover(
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

export interface MenuProps extends ComponentPropsWithoutRef<'div'> {
  trigger: Trigger;
  /** Accessible name of the menu, e.g. "Project actions". */
  label: string;
}

/** og-ui.js focuses the first item and adds arrow keys, Home/End and close-on-choice. */
export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu(
  { trigger, label, className, id, ...props },
  ref,
) {
  useOgUI();
  const autoId = useId();
  const menuId = id ?? autoId;
  return (
    <>
      {cloneElement(trigger, { popoverTarget: menuId, 'aria-haspopup': 'menu' })}
      <div
        ref={ref}
        popover="auto"
        id={menuId}
        role="menu"
        aria-label={label}
        className={cx('og-popover og-menu', className)}
        {...props}
      />
    </>
  );
});

export interface MenuItemProps extends ComponentPropsWithoutRef<'button'> {
  danger?: boolean;
}

export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(
  { danger, className, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      role="menuitem"
      className={cx('og-menu__item', danger && 'og-menu__item--danger', className)}
      {...props}
    />
  );
});

export const MenuSeparator = () => <hr className="og-menu__separator" />;
