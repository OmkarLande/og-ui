'use client';

import { forwardRef, Fragment, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, pageList, useOgUI } from '../util.js';

const ChevronLeft = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 12 6 8l4-4" />
  </svg>
);

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 12 4-4-4-4" />
  </svg>
);

export interface OgPaginationProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'onChange'> {
  page: number;
  pageCount: number;
  /** Render links. Without it, items are buttons that call onPageChange. */
  getHref?: (page: number) => string;
  onPageChange?: (page: number) => void;
  /** Pages shown either side of the current one. */
  siblings?: number;
}

export type PaginationProps = OgPaginationProps;

export const OgPagination = forwardRef<HTMLElement, OgPaginationProps>(function OgPagination(
  { page, pageCount, getHref, onPageChange, siblings = 1, className, 'aria-label': label = 'Pagination', ...props },
  ref,
) {
  useOgUI();
  const item = (to: number, content: ReactNode, extra: { label?: string; current?: boolean } = {}) => {
    const disabled = to < 1 || to > pageCount;
    const common = {
      className: 'og-pagination__item',
      'aria-label': extra.label,
      'aria-current': extra.current ? ('page' as const) : undefined,
      'aria-disabled': disabled || undefined,
    };
    return getHref ? (
      <a {...common} href={getHref(Math.min(Math.max(to, 1), pageCount))} onClick={() => !disabled && onPageChange?.(to)}>
        {content}
      </a>
    ) : (
      <button {...common} type="button" onClick={() => !disabled && onPageChange?.(to)}>
        {content}
      </button>
    );
  };

  return (
    <nav ref={ref} aria-label={label} className={cx('og-pagination', className)} {...props}>
      {item(page - 1, <ChevronLeft />, { label: 'Previous page' })}
      {pageList(page, pageCount, siblings).map((p, i) =>
        p === 'gap' ? (
          <span key={`gap${i}`} className="og-pagination__gap" aria-hidden="true">
            …
          </span>
        ) : (
          <Fragment key={p}>{item(p, p, { current: p === page })}</Fragment>
        ),
      )}
      {item(page + 1, <ChevronRight />, { label: 'Next page' })}
    </nav>
  );
});

export const Pagination = OgPagination;
