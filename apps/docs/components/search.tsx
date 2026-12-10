'use client';

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import { components } from '../lib/components';

interface Entry {
  title: string;
  group: string;
  summary: string;
  href: string;
}

const entries: Entry[] = [
  { title: 'Installation', group: 'Guide', summary: 'CLI, shadcn, npm, React and Next.js', href: '/docs/installation/' },
  { title: 'CLI & MCP Server', group: 'Guide', summary: 'Connect Claude Code, Codex, Cursor, Gemini CLI, VS Code, Windsurf via MCP', href: '/docs/cli/#mcp-server' },
  { title: 'Theming', group: 'Guide', summary: 'The theme contract, every token, writing a theme', href: '/docs/theming/' },
  { title: 'Theme contract', group: 'Guide', summary: 'Every --og-* token (v1.0) and the stability promise', href: '/docs/theming/contract/' },
  ...components.map((c) => ({ title: c.title, group: c.group, summary: c.summary, href: `/docs/components/${c.slug}/` })),
];

/** Title matches first (prefix before substring), then group and summary matches. */
function search(query: string): Entry[] {
  const q = query.trim().toLowerCase();
  if (!q) return entries;
  const scored = entries
    .map((e) => {
      const t = e.title.toLowerCase();
      const score = t.startsWith(q) ? 0 : t.includes(q) ? 1 : e.group.toLowerCase().includes(q) ? 2 : e.summary.toLowerCase().includes(q) ? 3 : -1;
      return { e, score };
    })
    .filter((x) => x.score >= 0);
  return scored.sort((a, b) => a.score - b.score).map((x) => x.e);
}

/** Header button plus a Ctrl+K / ⌘K / "/" search dialog over components and guides. */
export function Search() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [mac, setMac] = useState(false);
  const results = useMemo(() => search(query), [query]);

  const open = () => {
    setQuery('');
    setActive(0);
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.focus();
  };
  const go = (e: Entry | undefined) => {
    if (!e) return;
    dialog.current?.close();
    router.push(e.href);
  };

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest('input, textarea, select, [contenteditable="true"]');
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        open();
      } else if (e.key === '/' && !typing && !dialog.current?.open) {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Keep the active option in view while arrowing through a long list.
  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, listId]);

  const onInputKey = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(results[active]);
    }
  };

  return (
    <>
      <button type="button" className="d-search-btn" onClick={open} aria-haspopup="dialog">
        <span>Search</span>
        <kbd>{mac ? '⌘' : 'Ctrl'} K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="d-search"
        aria-label="Search the docs"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="d-search__box">
          <input
            ref={input}
            className="d-search__input"
            // type="text": with type="search" the first Esc only clears the field.
            type="text"
            autoComplete="off"
            spellCheck={false}
            placeholder="Search components and guides…"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results.length ? `${listId}-${active}` : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
          />
          <ul id={listId} className="d-search__list" role="listbox" aria-label="Results">
            {results.map((r, i) => (
              <li
                key={r.href}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                className="d-search__item"
                onMouseMove={() => setActive(i)}
                onClick={() => go(r)}
              >
                <span className="d-search__title">{r.title}</span>
                <span className="d-search__group">{r.group}</span>
                <span className="d-search__summary">{r.summary}</span>
              </li>
            ))}
            {results.length === 0 && <li className="d-search__empty">No component or guide matches “{query}”.</li>}
          </ul>
          <p className="d-search__hint" aria-hidden="true">
            <kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close
          </p>
        </div>
      </dialog>
    </>
  );
}
