'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { components, groups } from '../lib/components';

export function Sidebar() {
  const path = usePathname();
  const link = (href: string, label: string) => (
    <li key={href}>
      <Link href={href} aria-current={path === href ? 'page' : undefined}>
        {label}
      </Link>
    </li>
  );
  return (
    <nav className="d-sidebar" aria-label="Docs">
      <p className="d-sidebar__head">Get started</p>
      <ul>
        {link('/docs/installation/', 'Installation')}
        {link('/docs/theming/', 'Theming')}
        {link('/docs/theming/contract/', 'Theme contract')}
      </ul>
      {groups.map((g) => (
        <div key={g}>
          <p className="d-sidebar__head">{g}</p>
          <ul>{components.filter((c) => c.group === g).map((c) => link(`/docs/components/${c.slug}/`, c.title))}</ul>
        </div>
      ))}
    </nav>
  );
}
