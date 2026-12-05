import {
  createContext,
  forwardRef,
  Fragment,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import { cx, pageList, useOgUI } from './util.js';

// ---------------------------------------------------------------------------
// Tabs

export interface TabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends Omit<ComponentPropsWithoutRef<'div'>, 'defaultValue' | 'onChange'> {
  /** Accessible name of the tab list. */
  label: string;
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

/**
 * WAI-ARIA tabs with automatic activation. og-ui.js handles clicks and arrow keys/Home/End
 * and reports the change, so React state follows the DOM rather than fighting it.
 */
export function Tabs({ label, items, value, defaultValue, onValueChange, className, ...props }: TabsProps) {
  useOgUI();
  const root = useRef<HTMLDivElement>(null);
  const base = useId();
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? internal;
  const change = useRef(onValueChange);
  change.current = onValueChange;

  useEffect(() => {
    const el = root.current;
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<{ tab: HTMLElement }>).detail.tab.dataset.value;
      if (next === undefined) return;
      setInternal(next);
      change.current?.(next);
    };
    el?.addEventListener('og-tab-change', onChange);
    return () => el?.removeEventListener('og-tab-change', onChange);
  }, []);

  return (
    <div ref={root} className={cx('og-tabs', className)} data-og-tabs="" {...props}>
      <div className="og-tabs__list" role="tablist" aria-label={label}>
        {items.map((item, i) => {
          const selected = item.value === current;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              id={`${base}-t${i}`}
              aria-controls={`${base}-p${i}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              data-value={item.value}
              className="og-tabs__tab"
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item, i) => (
        <div
          key={item.value}
          role="tabpanel"
          id={`${base}-p${i}`}
          aria-labelledby={`${base}-t${i}`}
          tabIndex={0}
          hidden={item.value !== current}
          className="og-tabs__panel"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Accordion (native <details>: keyboard and screen readers work without JS)

const GroupName = createContext<string | undefined>(undefined);

export interface AccordionProps extends ComponentPropsWithoutRef<'div'> {
  /** Only one item open at a time (shared <details name>). */
  single?: boolean;
}

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  { single, className, ...props },
  ref,
) {
  const name = useId();
  return (
    <GroupName.Provider value={single ? name : undefined}>
      <div ref={ref} className={cx('og-accordion', className)} {...props} />
    </GroupName.Provider>
  );
});

export interface AccordionItemProps extends Omit<ComponentPropsWithoutRef<'details'>, 'title'> {
  title: ReactNode;
}

export const AccordionItem = forwardRef<HTMLDetailsElement, AccordionItemProps>(function AccordionItem(
  { title, children, ...props },
  ref,
) {
  const name = useContext(GroupName);
  return (
    <details ref={ref} name={name} {...props}>
      <summary>{title}</summary>
      <div className="og-accordion__content">{children}</div>
    </details>
  );
});

// ---------------------------------------------------------------------------
// Pagination

export interface PaginationProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'onChange'> {
  page: number;
  pageCount: number;
  /** Render links. Without it, items are buttons that call onPageChange. */
  getHref?: (page: number) => string;
  onPageChange?: (page: number) => void;
  /** Pages shown either side of the current one. */
  siblings?: number;
}

export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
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
      // Disabled links keep an href so they stay focusable; og-ui.js stops them activating.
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
      {item(page - 1, '‹', { label: 'Previous page' })}
      {pageList(page, pageCount, siblings).map((p, i) =>
        p === 'gap' ? (
          <span key={`gap${i}`} className="og-pagination__gap" aria-hidden="true">
            …
          </span>
        ) : (
          <Fragment key={p}>{item(p, p, { current: p === page })}</Fragment>
        ),
      )}
      {item(page + 1, '›', { label: 'Next page' })}
    </nav>
  );
});
