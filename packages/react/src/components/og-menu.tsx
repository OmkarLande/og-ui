'use client';

import { cloneElement, forwardRef, useId, type ComponentPropsWithoutRef, type ReactElement } from 'react';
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
}

export type MenuItemProps = OgMenuItemProps;

export const OgMenuItem = forwardRef<HTMLButtonElement, OgMenuItemProps>(function OgMenuItem(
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

export const OgMenuSeparator = () => <hr className="og-menu__separator" />;

export const Menu = OgMenu;
export const MenuItem = OgMenuItem;
export const MenuSeparator = OgMenuSeparator;
