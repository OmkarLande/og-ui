'use client';

import {
  cloneElement,
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cx, useOgUI } from '../util.js';

type Trigger = ReactElement<{ popoverTarget?: string; 'aria-haspopup'?: 'menu' }>;

export interface OgMenuProps extends ComponentPropsWithoutRef<'div'> {
  trigger: Trigger;
  /** Accessible name of the menu, e.g. "Project actions". */
  label: string;
}

export type MenuProps = OgMenuProps;

/** og-ui.js focuses the first item and adds arrow keys, Home/End and close-on-choice. */
export const OgMenu = forwardRef<HTMLDivElement, OgMenuProps>(function OgMenu(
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

export interface OgMenuItemProps extends ComponentPropsWithoutRef<'button'> {
  danger?: boolean;
  /** Its keys, shown on the right, e.g. "Ctrl+D". */
  shortcut?: string;
  /** Makes it a checkbox item, or a radio item with `radio`. */
  checked?: boolean;
  radio?: boolean;
}

export type MenuItemProps = OgMenuItemProps;

export const OgMenuItem = forwardRef<HTMLButtonElement, OgMenuItemProps>(function OgMenuItem(
  { danger, shortcut, checked, radio, className, type = 'button', children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      role={checked === undefined ? 'menuitem' : radio ? 'menuitemradio' : 'menuitemcheckbox'}
      aria-checked={checked}
      className={cx('og-menu__item', danger && 'og-menu__item--danger', className)}
      {...props}
    >
      {children}
      {shortcut && (
        <span className="og-menu__shortcut" aria-hidden="true">
          {shortcut}
        </span>
      )}
    </button>
  );
});

export const OgMenuSeparator = () => <hr className="og-menu__separator" />;

/** Names the items below it. */
export const OgMenuHeading = ({ children }: { children: ReactNode }) => (
  <div className="og-menu__heading" role="presentation">
    {children}
  </div>
);

export const Menu = OgMenu;
export const MenuItem = OgMenuItem;
export const MenuSeparator = OgMenuSeparator;
export const MenuHeading = OgMenuHeading;
