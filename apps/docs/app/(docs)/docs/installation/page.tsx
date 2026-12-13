import type { Metadata } from 'next';
import { installation } from '../../../../lib/guides';
import { Markdown } from '../../../../lib/markdown';

export const metadata: Metadata = {
  alternates: { canonical: '/docs/installation/' },
  title: 'Installation',
  description: 'Install OG UI with its CLI, the shadcn CLI, npm or the React package.',
};

export default function Installation() {
  return (
    <article className="d-article">
      <p className="d-eyebrow">Get started</p>
      <h1>Installation</h1>
      <Markdown source={installation} />
    </article>
  );
}
