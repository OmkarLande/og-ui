import { forwardRef, Fragment, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgBreadcrumbItem {
  label: ReactNode;
  href?: string;
  onClick?: () => void;
}

export type BreadcrumbItem = OgBreadcrumbItem;

export interface OgBreadcrumbProps extends ComponentPropsWithoutRef<'nav'> {
  items: OgBreadcrumbItem[];
  separator?: ReactNode;
}

export type BreadcrumbProps = OgBreadcrumbProps;

export const OgBreadcrumb = forwardRef<HTMLElement, OgBreadcrumbProps>(function OgBreadcrumb(
  { items, separator = '/', className, 'aria-label': label = 'Breadcrumb', ...props },
  ref,
) {
  return (
    <nav ref={ref} aria-label={label} className={cx('og-breadcrumb', className)} {...props}>
      <ol className="og-breadcrumb__list">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <Fragment key={i}>
              {i > 0 && (
                <li className="og-breadcrumb__sep" aria-hidden="true">
                  {separator}
                </li>
              )}
              <li className="og-breadcrumb__item">
                {item.href && !isLast ? (
                  <a className="og-breadcrumb__link" href={item.href} onClick={item.onClick}>
                    {item.label}
                  </a>
                ) : item.onClick && !isLast ? (
                  <button type="button" className="og-breadcrumb__link" onClick={item.onClick}>
                    {item.label}
                  </button>
                ) : (
                  <span className="og-breadcrumb__link" aria-current={isLast ? 'page' : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
});

export const Breadcrumb = OgBreadcrumb;
