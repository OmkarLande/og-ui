'use client';

import { useEffect, useId, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgTabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export type TabItem = OgTabItem;

export interface OgTabsProps extends Omit<ComponentPropsWithoutRef<'div'>, 'defaultValue' | 'onChange'> {
  /** Accessible name of the tab list. */
  label: string;
  items: OgTabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export type TabsProps = OgTabsProps;

/**
 * WAI-ARIA tabs with automatic activation. og-ui.js handles clicks and arrow keys/Home/End
 * and reports the change, so React state follows the DOM rather than fighting it.
 */
export function OgTabs({ label, items, value, defaultValue, onValueChange, className, ...props }: OgTabsProps) {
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

export const Tabs = OgTabs;
