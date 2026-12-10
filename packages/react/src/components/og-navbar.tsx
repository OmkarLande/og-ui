'use client';

import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgSiteLink {
  href: string;
  label: ReactNode;
  /** Marks the page you are on (aria-current="page"). */
  current?: boolean;
}

export type SiteLink = OgSiteLink;

export interface OgNavbarProps extends Omit<ComponentPropsWithoutRef<'header'>, 'children'> {
  brand: ReactNode;
  brandHref?: string;
  links: OgSiteLink[];
  /** Buttons or a theme switcher, on the right. */
  actions?: ReactNode;
  sticky?: boolean;
  /** id of the og-drawer to open from the menu button on small screens. Leave out for no button. */
  menuId?: string;
  linkComponent?: ElementType;
}

export type NavbarProps = OgNavbarProps;

export function OgNavbar({
  brand,
  brandHref = '/',
  links,
  actions,
  sticky,
  menuId,
  linkComponent: Link = 'a',
  className,
  ...props
}: OgNavbarProps) {
  useOgUI();
  return (
    <header className={cx('og-navbar', sticky && 'og-navbar--sticky', className)} {...props}>
      <Link className="og-navbar__brand" href={brandHref}>
        {brand}
      </Link>
      <nav className="og-navbar__links" aria-label="Primary">
        {links.map((l) => (
          <Link key={l.href} className="og-navbar__link" href={l.href} aria-current={l.current ? 'page' : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
      {actions && <div className="og-navbar__actions">{actions}</div>}
      {menuId && (
        <button
          type="button"
          className="og-button og-button--icon og-navbar__toggle"
          data-og-open={menuId}
          aria-label="Open menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 5h12M3 9h12M3 13h12" />
          </svg>
        </button>
      )}
    </header>
  );
}

export const Navbar = OgNavbar;
