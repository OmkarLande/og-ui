import type { Metadata } from 'next';
import { theming } from '../../../../lib/guides';
import { Markdown } from '../../../../lib/markdown';
import { TokenTable } from '../../../../components/token-table';

export const metadata: Metadata = {
  alternates: { canonical: '/docs/theming/' },
  title: 'Theming',
  description: 'The OG UI theme contract, every token, and how to write your own theme.',
};

export default function Theming() {
  return (
    <article className="d-article">
      <p className="d-eyebrow">Get started</p>
      <h1>Theming</h1>
      <Markdown source={theming} />
      <h2 id="tokens">Every token, live</h2>
      <TokenTable />
    </article>
  );
}
