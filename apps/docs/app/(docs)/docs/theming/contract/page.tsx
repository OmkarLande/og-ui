import type { Metadata } from 'next';
import { contract } from '../../../../../lib/guides';
import { Markdown } from '../../../../../lib/markdown';

export const metadata: Metadata = {
  alternates: { canonical: '/docs/theming/contract/' },
  title: 'Theme contract',
  description: 'Every OG UI theme token (v1.0), its CSS variable, an example, and the 1.x stability promise.',
};

export default function Contract() {
  return (
    <article className="d-article">
      <p className="d-eyebrow">Theming</p>
      <h1>Theme contract v1.0</h1>
      <Markdown source={contract} />
    </article>
  );
}
