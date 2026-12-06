'use client';

import { useState } from 'react';
import { themes } from '@og-ui/tokens';
import { CodeLines, CopyButton } from './code-block';
import { Preview } from './preview';
import { usePreviewTheme } from './theme-context';

/** Shadcn-style example: the live preview, then its code (React or HTML) folded under "View code". */
export function ExampleCard({
  html,
  code,
  react,
  previewClassName,
}: {
  html: string;
  code: string;
  react: string;
  previewClassName?: string;
}) {
  const [lang, setLang] = useState<'react' | 'html'>('react');
  const [open, setOpen] = useState(false);
  const { theme, mode } = usePreviewTheme();
  const themeLabel = themes.find((t) => t.name === theme)?.label ?? theme;
  const shown = lang === 'react' ? react : code;

  return (
    <div className="d-example-card">
      <div className="d-example-card__stage">
        <span className="d-example-card__theme">
          {themeLabel} · {mode}
        </span>
        <Preview html={html} className={previewClassName ? `d-preview ${previewClassName}` : 'd-preview'} />
      </div>

      <div className="d-example-card__code" data-open={open || undefined}>
        <div className="d-example-card__bar">
          <div className="d-code__tabs" role="group" aria-label="Code language">
            {(['react', 'html'] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l === 'react' ? 'React' : 'HTML'}
              </button>
            ))}
          </div>
          <CopyButton text={shown} />
        </div>
        <CodeLines code={shown} />
        {!open && (
          <button type="button" className="d-example-card__expand" onClick={() => setOpen(true)}>
            View code
          </button>
        )}
      </div>
    </div>
  );
}
