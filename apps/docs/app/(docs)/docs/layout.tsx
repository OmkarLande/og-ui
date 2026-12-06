import type { ReactNode } from 'react';
import { Sidebar } from '../../../components/sidebar';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="d-wrap d-docs">
      <Sidebar />
      <main className="d-content">{children}</main>
    </div>
  );
}
