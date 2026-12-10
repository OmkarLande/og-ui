'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { components, groups } from '../lib/components';

const GUIDE_LINKS: [string, string][] = [
  ['/docs/installation/', 'Installation'],
  ['/docs/cli/', 'CLI & MCP'],
  ['/docs/theming/', 'Theming'],
  ['/docs/theming/contract/', 'Theme contract'],
];

export function Sidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const activeTitle =
    GUIDE_LINKS.find(([href]) => href === path)?.[1] ??
    components.find((c) => `/docs/components/${c.slug}/` === path)?.title ??
    'Browse docs';

  const link = (href: string, label: string) => (
    <li key={href}>
      <Link href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>
        {label}
      </Link>
    </li>
  );

  return (
    <nav className="d-sidebar" aria-label="Docs">
      <button
        type="button"
        className="d-sidebar__toggle"
        aria-expanded={open}
        aria-controls="d-sidebar-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="d-sidebar__toggle-text">
          <strong>Menu</strong>
          <span>{activeTitle}</span>
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={open ? 'is-open' : undefined}
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>

      <div id="d-sidebar-panel" className="d-sidebar__panel" data-open={open ? '' : undefined}>
        <p className="d-sidebar__head">Get started</p>
        <ul>{GUIDE_LINKS.map(([href, label]) => link(href, label))}</ul>
        {groups.map((g) => (
          <div key={g}>
            <p className="d-sidebar__head">{g}</p>
            <ul>{components.filter((c) => c.group === g).map((c) => link(`/docs/components/${c.slug}/`, c.title))}</ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
