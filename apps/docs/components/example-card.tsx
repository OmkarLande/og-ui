'use client';

import { useState } from 'react';
import { FRAMEWORKS, type FrameworkId } from '../lib/framework-list';
import { CodeLines, CopyButton } from './code-block';
import { useFramework } from './framework-context';
import { Preview } from './preview';
import { usePreviewTheme } from './theme-context';

const HtmlIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3l-2 10" />
  </svg>
);

/** Shadcn-style example: live themed preview, then framework-tabbed code (React, Next.js, Vue, Angular, HTML). */
export function ExampleCard({
  html,
  examples,
  previewClassName,
}: {
  html: string;
  examples: Record<FrameworkId, string>;
  previewClassName?: string;
}) {
  const { framework, setFramework } = useFramework();
  const [open, setOpen] = useState(false);
  const { themes, theme, mode } = usePreviewTheme();

  const themeLabel = themes.find((t) => t.name === theme)?.label ?? theme;
  const shown = examples[framework];

  return (
    <div className="d-example-card">
      <div className="d-example-card__stage">
        <span className="d-example-card__theme" translate="no">
          {themeLabel} · {mode}
        </span>
        <Preview html={html} className={previewClassName ? `d-preview ${previewClassName}` : 'd-preview'} />
      </div>

      <div className="d-example-card__code" data-open={open || undefined}>
        <div className="d-example-card__bar">
          <div className="d-code__tabs" role="group" aria-label="Framework">
            {FRAMEWORKS.map((fw) => (
              <button
                key={fw.id}
                type="button"
                className="d-fw-tab"
                aria-pressed={framework === fw.id}
                onClick={() => setFramework(fw.id)}
              >
                {fw.icon ? (
                  <img
                    src={fw.icon}
                    alt=""
                    width={15}
                    height={15}
                    className={fw.id === 'nextjs' ? 'd-fw-tab__icon d-fw-tab__icon--next' : 'd-fw-tab__icon'}
                  />
                ) : (
                  <HtmlIcon />
                )}
                <span>{fw.label}</span>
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
