import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CodeBlock } from '../../../../../components/code-block';
import { DocsMotion } from '../../../../../components/docs-motion';
import { ExampleCard } from '../../../../../components/example-card';
import { InstallTabs } from '../../../../../components/install-tabs';
import { ThemeBar } from '../../../../../components/theme-bar';
import { bySlug, components, type Variant } from '../../../../../lib/components';
import { buildFrameworkExamples } from '../../../../../lib/frameworks';
import { slugify } from '../../../../../lib/markdown';

export const dynamicParams = false;
export const generateStaticParams = () => components.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = bySlug((await params).slug);
  return doc
    ? { title: doc.title, description: doc.summary, alternates: { canonical: `/docs/components/${doc.slug}/` } }
    : {};
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const doc = bySlug((await params).slug);
  if (!doc) notFound();
  const cli = doc.install?.split(' ')[0] ?? doc.slug;
  const [first, ...rest] = doc.variants;
  const example = (v: Variant) => (
    <ExampleCard
      html={v.html}
      examples={buildFrameworkExamples(doc, v)}
      previewClassName={doc.slug === 'tooltip' ? 'd-preview--tooltip' : undefined}
    />
  );

  return (
    <DocsMotion>
      <article className="d-article">
        <p className="d-eyebrow">{doc.group}</p>
        <h1>{doc.title}</h1>
        <p className="d-lead">{doc.summary}</p>
        <div className="d-sticky">
          <ThemeBar compact />
        </div>

        <section className="d-example">{example(first!)}</section>

        <section className="d-example">
          <h2 id="installation">Installation</h2>
          <InstallTabs cli={cli} react />
        </section>

        <section className="d-example">
          <h2 id="usage">Usage</h2>
          <CodeBlock code={doc.react} lang="tsx" />
        </section>

        {rest.length > 0 && (
          <section className="d-example">
            <h2 id="examples">Examples</h2>
            {rest.map((v) => (
              <div key={v.label} className="d-example__item">
                <h3 id={slugify(v.label)}>{v.label}</h3>
                {example(v)}
              </div>
            ))}
          </section>
        )}

        <section className="d-example">
          <h2 id="accessibility">Accessibility</h2>
          <ul>
            {[...doc.keyboard, ...(doc.notes ?? [])].map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </section>
      </article>
    </DocsMotion>
  );
}
