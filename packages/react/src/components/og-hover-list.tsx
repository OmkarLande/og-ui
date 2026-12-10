'use client';

import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgHoverListItem {
  title: ReactNode;
  href: string;
  /** Short labels under the title, for example the stack. */
  tags?: string[];
  /** The preview shown on hover: your <img> (with width and height, alt="") or next/image. It is decoration. */
  preview: ReactNode;
  /** Text on the right. Default "View project". */
  cta?: ReactNode;
}

export type HoverListItem = OgHoverListItem;

export interface OgHoverListProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  items: OgHoverListItem[];
  linkComponent?: ElementType;
}

export type HoverListProps = OgHoverListProps;

/**
 * Rows with a preview image that follows the pointer. The keyboard gets the preview beside the focused row;
 * touch screens get a small thumbnail per row.
 */
export function OgHoverList({ items, linkComponent: Link = 'a', className, ...props }: OgHoverListProps) {
  useOgUI();
  return (
    <div className={cx('og-hover-list', className)} data-og-hover-list="" suppressHydrationWarning {...props}>
      <ul className="og-hover-list__items">
        {items.map((item) => (
          <li key={item.href} className="og-hover-list__item">
            <Link className="og-hover-list__link" href={item.href}>
              <span className="og-hover-list__main">
                <span className="og-hover-list__title">{item.title}</span>
                {item.tags && item.tags.length > 0 && (
                  <span className="og-hover-list__tags">
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                )}
              </span>
              <span className="og-hover-list__cta">
                {item.cta ?? 'View project'}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 11l6-6M6 5h5v5" />
                </svg>
              </span>
            </Link>
            <figure className="og-hover-list__preview" aria-hidden="true">
              {item.preview}
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const HoverList = OgHoverList;
