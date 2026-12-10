'use client';

import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react';
import { cx, useOgUI } from '../util.js';
import { OgKbd } from './og-kbd.js';

function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (el: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as { current: T | null }).current = el;
    }
  };
}

export interface OgCommandItem {
  id: string;
  label: ReactNode;
  meta?: ReactNode;
  keywords?: string;
  group?: string;
  icon?: ReactNode;
  shortcut?: string[];
  href?: string;
  disabled?: boolean;
  onSelect?: () => void;
}

export type CommandItem = OgCommandItem;

export interface OgCommandProps extends Omit<ComponentPropsWithoutRef<'dialog'>, 'title' | 'open'> {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  items: OgCommandItem[];
  placeholder?: string;
  emptyText?: ReactNode;
  label?: string;
  footer?: ReactNode;
  /** Bind global Ctrl+K / Cmd+K to toggle this command palette. */
  hotkey?: boolean;
}

export type CommandProps = OgCommandProps;

export const OgCommand = forwardRef<HTMLDialogElement, OgCommandProps>(function OgCommand(
  {
    open,
    onOpenChange,
    items,
    placeholder = 'Search commands…',
    emptyText = 'No matching results.',
    label = 'Command palette',
    footer,
    hotkey = false,
    className,
    onClose,
    ...props
  },
  ref,
) {
  useOgUI();
  const inner = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const el = inner.current;
    if (!el || el.open === open) return;
    if (open) {
      setQuery('');
      setActiveIdx(0);
      el.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      el.close();
    }
  }, [open]);

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange?.(!open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hotkey, open, onOpenChange]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay = `${typeof item.label === 'string' ? item.label : ''} ${typeof item.meta === 'string' ? item.meta : ''} ${item.keywords ?? ''} ${item.group ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, query]);

  const enabled = filtered.filter((i) => !i.disabled);
  const safeIdx = enabled.length ? Math.min(activeIdx, enabled.length - 1) : 0;
  const activeId = enabled[safeIdx]?.id;

  const grouped = useMemo(() => {
    const map = new Map<string, OgCommandItem[]>();
    for (const item of filtered) {
      const g = item.group ?? '';
      const arr = map.get(g) ?? [];
      arr.push(item);
      map.set(g, arr);
    }
    return [...map.entries()];
  }, [filtered]);

  const activate = (item: OgCommandItem) => {
    if (item.disabled) return;
    onOpenChange?.(false);
    item.onSelect?.();
  };

  useEffect(() => {
    if (!activeId) return;
    const el = listRef.current?.querySelector(`[data-cmd-id="${CSS.escape(activeId)}"]`);
    if (el instanceof HTMLElement) el.scrollIntoView({ block: 'nearest' });
  }, [activeId]);

  const onInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!enabled.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % enabled.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (i <= 0 ? enabled.length - 1 : i - 1));
    } else if (e.key === 'Enter') {
      const item = enabled[safeIdx];
      if (item) {
        e.preventDefault();
        if (item.href && !item.onSelect) {
          onOpenChange?.(false);
          window.location.href = item.href;
        } else {
          activate(item);
        }
      }
    }
  };

  return (
    <dialog
      ref={mergeRefs(ref, inner)}
      aria-label={label}
      className={cx('og-dialog', 'og-command', className)}
      data-og-command=""
      suppressHydrationWarning
      onClose={(e) => {
        onClose?.(e);
        onOpenChange?.(false);
      }}
      {...props}
    >
      <div className="og-command__search">
        <span className="og-command__search-icon" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          className="og-command__input"
          placeholder={placeholder}
          aria-label={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={onInputKeyDown}
        />
        <OgKbd>Esc</OgKbd>
      </div>
      <div ref={listRef} className="og-command__list" role="listbox" aria-label={label}>
        {filtered.length === 0 ? (
          <p className="og-command__empty">{emptyText}</p>
        ) : (
          grouped.map(([groupName, groupItems]) => (
            <div key={groupName || '__default'} className="og-command__group">
              {groupName && <div className="og-command__heading">{groupName}</div>}
              {groupItems.map((item) => {
                const isSelected = item.id === activeId;
                const innerContent = (
                  <>
                    {item.icon && (
                      <span className="og-command__icon" aria-hidden="true">
                        {item.icon}
                      </span>
                    )}
                    <span className="og-command__label">{item.label}</span>
                    {item.meta && <span className="og-command__meta">{item.meta}</span>}
                    {item.shortcut && (
                      <span className="og-command__shortcut">
                        {item.shortcut.map((k) => (
                          <OgKbd key={k}>{k}</OgKbd>
                        ))}
                      </span>
                    )}
                  </>
                );
                return item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={item.disabled || undefined}
                    data-cmd-id={item.id}
                    className="og-command__item"
                    onMouseEnter={() => {
                      const idx = enabled.findIndex((x) => x.id === item.id);
                      if (idx >= 0) setActiveIdx(idx);
                    }}
                    onClick={() => activate(item)}
                  >
                    {innerContent}
                  </a>
                ) : (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={item.disabled}
                    data-cmd-id={item.id}
                    className="og-command__item"
                    onMouseEnter={() => {
                      const idx = enabled.findIndex((x) => x.id === item.id);
                      if (idx >= 0) setActiveIdx(idx);
                    }}
                    onClick={() => activate(item)}
                  >
                    {innerContent}
                  </button>
                );
              })}
            </div>
          ))
        )}
      </div>
      {footer !== undefined ? (
        <footer className="og-command__footer">{footer}</footer>
      ) : (
        <footer className="og-command__footer">
          <span>
            <OgKbd>↑</OgKbd> <OgKbd>↓</OgKbd> navigate
          </span>
          <span>
            <OgKbd>↵</OgKbd> select
          </span>
        </footer>
      )}
    </dialog>
  );
});

export const Command = OgCommand;
