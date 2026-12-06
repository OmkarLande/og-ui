// A tiny Markdown renderer for our own guide strings: ## headings, paragraphs, - lists,
// ``` fences, `code`, **bold** and [links](/path). Not for untrusted input.
import { Fragment, type ReactNode } from 'react';
import { CodeBlock } from '../components/code-block';

function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={i} href={link[2]}>{link[1]}</a>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** The ## headings, for the page's table of contents. */
export const headings = (md: string) => [...md.matchAll(/^## (.+)$/gm)].map((m) => m[1]!);

export function Markdown({ source }: { source: string }) {
  const out: ReactNode[] = [];
  let key = 0;
  const fence = /```(\w*)\n([\s\S]*?)\n```/g;
  const text = source.trim();
  let last = 0;
  const prose = (chunk: string) => {
    for (const para of chunk.split(/\n{2,}/)) {
      const p = para.trim();
      if (!p) continue;
      if (p.startsWith('### ')) {
        const text = p.slice(4);
        out.push(
          <h3 key={key++} id={slugify(text)}>
            {text}
          </h3>,
        );
      } else if (p.startsWith('## ')) {
        const text = p.slice(3);
        out.push(
          <h2 key={key++} id={slugify(text)}>
            {text}
          </h2>,
        );
      } else if (p.startsWith('- ')) {
        out.push(
          <ul key={key++}>
            {p.split(/\n- /).map((li, i) => (
              <li key={i}>{inline(li.replace(/^- /, ''))}</li>
            ))}
          </ul>,
        );
      } else {
        out.push(<p key={key++}>{inline(p)}</p>);
      }
    }
  };
  for (const m of text.matchAll(fence)) {
    prose(text.slice(last, m.index));
    out.push(<CodeBlock key={key++} code={m[2]!} lang={m[1] || 'txt'} />);
    last = m.index! + m[0].length;
  }
  prose(text.slice(last));
  return <>{out}</>;
}
