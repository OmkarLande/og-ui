import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgFooterLink {
  href: string;
  label: ReactNode;
}

export interface OgFooterGroup {
  heading: string;
  links: OgFooterLink[];
}

export type FooterGroup = OgFooterGroup;

export interface OgFooterProps extends Omit<ComponentPropsWithoutRef<'footer'>, 'children'> {
  brand: ReactNode;
  /** One short line under the brand. */
  tagline?: ReactNode;
  groups?: OgFooterGroup[];
  legal?: ReactNode;
  linkComponent?: ElementType;
}

export type FooterProps = OgFooterProps;

export function OgFooter({ brand, tagline, groups = [], legal, linkComponent: Link = 'a', className, ...props }: OgFooterProps) {
  return (
    <footer className={cx('og-footer', className)} {...props}>
      <div className="og-footer__brand">
        <strong>{brand}</strong>
        {tagline && <p>{tagline}</p>}
      </div>
      {groups.map((g) => (
        <nav key={g.heading} className="og-footer__group" aria-label={g.heading}>
          <h2 className="og-footer__heading">{g.heading}</h2>
          {g.links.map((l) => (
            <Link key={l.href} className="og-footer__link" href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      ))}
      {legal && <p className="og-footer__legal">{legal}</p>}
    </footer>
  );
}

export const Footer = OgFooter;
