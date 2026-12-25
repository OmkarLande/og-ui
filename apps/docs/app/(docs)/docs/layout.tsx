import type { ReactNode } from 'react';
import { Sidebar } from '../../../components/sidebar';
import { components, groups } from '../../../lib/components';

const links = groups.map((title) => ({
  title,
  links: components.filter((c) => c.group === title).map((c): [string, string] => [`/docs/components/${c.slug}/`, c.title]),
}));

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="d-wrap d-docs">
      <Sidebar groups={links} />
      <main className="d-content">{children}</main>
    </div>
  );
}
