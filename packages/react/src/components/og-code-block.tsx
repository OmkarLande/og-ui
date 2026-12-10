'use client';

import { forwardRef, useEffect, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgCodeBlockProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'onCopy'> {
  code: string;
  title?: ReactNode;
  language?: string;
  terminal?: boolean;
  wrap?: boolean;
  copyable?: boolean;
  maxHeight?: string;
  onCopy?: () => void;
}

export type CodeBlockProps = OgCodeBlockProps;

export const OgCodeBlock = forwardRef<HTMLDivElement, OgCodeBlockProps>(function OgCodeBlock(
  { code, title, language, terminal, wrap, copyable = true, maxHeight, className, onCopy, ...props },
  ref,
) {
  useOgUI();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(code);
    } catch {
      /* ignore when clipboard is unavailable */
    }
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    onCopy?.();
  };

  return (
    <div
      ref={ref}
      className={cx('og-code-block', terminal && 'og-code-block--terminal', wrap && 'og-code-block--wrap', className)}
      {...props}
    >
      {(title || language || copyable) && (
        <header className="og-code-block__header">
          {title ? <span className="og-code-block__title">{title}</span> : <span className="og-code-block__title" />}
          {language && <span className="og-code-block__lang">{language}</span>}
          {copyable && (
            <button
              type="button"
              className="og-code-block__copy"
              data-og-copy={code}
              data-copied={copied ? '' : undefined}
              onClick={copy}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          )}
        </header>
      )}
      <pre className="og-code-block__pre" style={maxHeight ? ({ maxHeight } as CSSProperties) : undefined}>
        <code>{code}</code>
      </pre>
    </div>
  );
});

export const CodeBlock = OgCodeBlock;
