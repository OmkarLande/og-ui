'use client';

import { useState } from 'react';
import { themes } from '@og-ui/tokens';
import { CopyButton } from './code-block';
import { Preview } from './preview';
import { usePreviewTheme } from './theme-context';

/** Shadcn-inspired Preview / HTML tabbed showcase card. */
export function ExampleCard({
  html,
  code,
  previewClassName,
}: {
  html: string;
  code: string;
  previewClassName?: string;
}) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const { theme, mode } = usePreviewTheme();
  const themeLabel = themes.find((t) => t.name === theme)?.label ?? theme;

  return (
    <div className="d-example-card">
      <div className="d-example-card__bar">
        <div className="d-code__tabs" role="group" aria-label="Example view">
          <button type="button" aria-pressed={tab === 'preview'} onClick={() => setTab('preview')}>
            Preview
          </button>
          <button type="button" aria-pressed={tab === 'code'} onClick={() => setTab('code')}>
            HTML
          </button>
        </div>
        <div className="d-example-card__meta">
          <span className="d-example-card__theme">
            {themeLabel} · {mode}
          </span>
          <CopyButton text={code} />
        </div>
      </div>

      {tab === 'preview' ? (
        <Preview html={html} className={previewClassName ? `d-preview ${previewClassName}` : 'd-preview'} />
      ) : (
        <div className="d-example-card__code">
          <pre>
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
