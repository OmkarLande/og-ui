import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AllThemes } from '../../../../../components/all-themes';
import { CodeBlock } from '../../../../../components/code-block';
import { ExampleCard } from '../../../../../components/example-card';
import { ThemeBar } from '../../../../../components/theme-bar';
import { bySlug, components, withIds } from '../../../../../lib/components';
import { slugify } from '../../../../../lib/markdown';

export const dynamicParams = false;
export const generateStaticParams = () => components.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = bySlug((await params).slug);
  return doc ? { title: doc.title, description: doc.summary } : {};
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const doc = bySlug((await params).slug);
  if (!doc) notFound();
  const cli = doc.install?.split(' ')[0] ?? doc.slug;

  return (
    <article className="d-article">
      <p className="d-eyebrow">{doc.group}</p>
      <h1>{doc.title}</h1>
      <p className="d-lead">{doc.summary}</p>
      <div className="d-sticky">
        <ThemeBar compact />
      </div>

      {doc.variants.map((v) => (
        <section key={v.label} className="d-example">
          <h2 id={slugify(v.label)}>{v.label}</h2>
          <ExampleCard
            html={v.html}
            code={withIds(v.html, doc.slug)}
            previewClassName={doc.slug === 'tooltip' ? 'd-preview--tooltip' : undefined}
          />
        </section>
      ))}

      <section className="d-example">
        <h2 id="react">React</h2>
        <CodeBlock code={doc.react} lang="tsx" />
      </section>

      <section className="d-example">
        <h2 id="every-theme">In every theme</h2>
        <AllThemes html={doc.variants[0]!.html} tileHtml={doc.tileHtml} layout={doc.tileLayout} />
      </section>

      <section className="d-example">
        <h2 id="keyboard">Keyboard and screen readers</h2>
        <ul>
          {[...doc.keyboard, ...(doc.notes ?? [])].map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </section>

      <section className="d-example">
        <h2 id="install">Install</h2>
        <CodeBlock code={`npx @og-ui/cli add ${cli}\nnpx @og-ui/cli add ${cli} --react   # with the React component`} lang="bash" />
      </section>
    </article>
  );
}
