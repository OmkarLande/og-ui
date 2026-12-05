'use client';

import { useState } from 'react';

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="d-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {}
      }}
    >
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

export function CodeBlock({ code, lang }: { code: string; lang: string }) {
  return (
    <div className="d-code">
      <div className="d-code__bar">
        <span className="d-code__lang">{lang}</span>
        <CopyButton text={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** HTML / React tabs over one example. */
export function CodeTabs({ html, react }: { html: string; react: string }) {
  const [tab, setTab] = useState<'html' | 'react'>('html');
  const code = tab === 'html' ? html : react;
  return (
    <div className="d-code">
      <div className="d-code__bar">
        <div className="d-code__tabs" role="group" aria-label="Code language">
          {(['html', 'react'] as const).map((t) => (
            <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}>
              {t === 'html' ? 'HTML' : 'React'}
            </button>
          ))}
        </div>
        <CopyButton text={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
