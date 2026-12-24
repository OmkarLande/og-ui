'use client';

import {
  forwardRef,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type ElementType,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgSidebarProps extends ComponentPropsWithoutRef<'nav'> {
  /** The id an OgSidebarTrigger opens on small screens. */
  id: string;
  /** Accessible name, e.g. "Workspace". */
  label: string;
  brand?: ReactNode;
  brandIcon?: ReactNode;
  brandHref?: string;
  footer?: ReactNode;
  /** Icons only. Leave out to let the sidebar keep the state itself. */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Accessible name of the collapse button, which also says expanded or collapsed. */
  toggleLabel?: string;
  linkComponent?: ElementType;
}

export type SidebarProps = OgSidebarProps;

export const OgSidebar = forwardRef<HTMLElement, OgSidebarProps>(function OgSidebar(
  {
    label,
    brand,
    brandIcon,
    brandHref = '/',
    footer,
    collapsed: controlled,
    defaultCollapsed = false,
    onCollapsedChange,
    toggleLabel = 'Sidebar',
    linkComponent: Link = 'a',
    className,
    children,
    ...props
  },
  ref,
) {
  useOgUI();
  const [own, setOwn] = useState(defaultCollapsed);
  const collapsed = controlled ?? own;

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const bar = e.currentTarget.closest('nav')!;
    // In the drawer there is nothing to collapse: it closes.
    if (bar.matches(':popover-open')) return bar.hidePopover();
    setOwn(!collapsed);
    onCollapsedChange?.(!collapsed);
  };

  return (
    <nav
      ref={ref}
      popover="auto"
      aria-label={label}
      data-collapsed={collapsed ? '' : undefined}
      className={cx('og-sidebar', className)}
      {...props}
    >
      <header className="og-sidebar__header">
        {brand && (
          <Link className="og-sidebar__brand" href={brandHref}>
            {brandIcon && (
              <span className="og-sidebar__icon" aria-hidden="true">
                {brandIcon}
              </span>
            )}
            <span className="og-sidebar__label">{brand}</span>
          </Link>
        )}
        <button
          type="button"
          className="og-button og-button--ghost og-button--icon og-sidebar__toggle"
          aria-expanded={!collapsed}
          aria-label={toggleLabel}
          onClick={toggle}
        />
      </header>
      <div className="og-sidebar__body">{children}</div>
      {footer && <footer className="og-sidebar__footer">{footer}</footer>}
    </nav>
  );
});

export interface OgSidebarGroupProps {
  title?: ReactNode;
  /** The title opens and closes the group. */
  collapsible?: boolean;
  defaultOpen?: boolean;
  /** OgSidebarItems. */
  children: ReactNode;
}

export type SidebarGroupProps = OgSidebarGroupProps;

export function OgSidebarGroup({ title, collapsible, defaultOpen = true, children }: OgSidebarGroupProps) {
  const id = useId();
  const name = <span className="og-sidebar__label">{title}</span>;
  const list = (
    <ul className="og-sidebar__list" aria-labelledby={title && !collapsible ? id : undefined}>
      {children}
    </ul>
  );
  return collapsible ? (
    <details className="og-sidebar__group" open={defaultOpen}>
      <summary className="og-sidebar__heading">{name}</summary>
      {list}
    </details>
  ) : (
    <div className="og-sidebar__group">
      {title && (
        <div className="og-sidebar__heading" id={id}>
          {name}
        </div>
      )}
      {list}
    </div>
  );
}

export interface OgSidebarItemProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  icon: ReactNode;
  count?: ReactNode;
  /** Marks the page you are on (aria-current="page"). */
  current?: boolean;
  linkComponent?: ElementType;
  children: ReactNode;
}

export type SidebarItemProps = OgSidebarItemProps;

export function OgSidebarItem({
  icon,
  count,
  current,
  linkComponent: Link = 'a',
  className,
  children,
  ...props
}: OgSidebarItemProps) {
  return (
    <li>
      <Link className={cx('og-sidebar__link', className)} aria-current={current ? 'page' : undefined} {...props}>
        <span className="og-sidebar__icon" aria-hidden="true">
          {icon}
        </span>
        <span className="og-sidebar__label">{children}</span>
        {count !== undefined && <span className="og-badge og-sidebar__count">{count}</span>}
      </Link>
    </li>
  );
}

export interface OgSidebarTriggerProps extends ComponentPropsWithoutRef<'button'> {
  /** The sidebar's id. */
  sidebar: string;
}

export type SidebarTriggerProps = OgSidebarTriggerProps;

/** The menu button. It only shows on small screens, where the sidebar is a drawer. */
export function OgSidebarTrigger({ sidebar, className, ...props }: OgSidebarTriggerProps) {
  return (
    <button
      type="button"
      className={cx('og-button og-button--icon og-sidebar__trigger', className)}
      popoverTarget={sidebar}
      aria-label="Open menu"
      {...props}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M3 5h12M3 9h12M3 13h12" />
      </svg>
    </button>
  );
}

export const Sidebar = OgSidebar;
export const SidebarGroup = OgSidebarGroup;
export const SidebarItem = OgSidebarItem;
export const SidebarTrigger = OgSidebarTrigger;
