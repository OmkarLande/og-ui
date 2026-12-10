'use client';

import { forwardRef, useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { animateTicker, parseTicker } from '@og-ui/core/og-ui.js';
import { cx, useOgUI } from '../util.js';

export interface OgTickerProps extends ComponentPropsWithoutRef<'span'> {
  /** The final text, e.g. "$12,800". It renders as is on the server and under reduced motion. */
  children: string;
  /** Count from this number. Default 0. */
  from?: number;
}

export type TickerProps = OgTickerProps;

/** A number that counts up once, the first time it scrolls into view, and re-animates on value updates. */
export const OgTicker = forwardRef<HTMLSpanElement, OgTickerProps>(function OgTicker(
  { from, className, children, ...props },
  ref,
) {
  useOgUI();
  const inner = useRef<HTMLSpanElement>(null);
  const prev = useRef(children);

  useEffect(() => {
    if (prev.current === children) return;
    const oldVal = parseTicker(prev.current)?.value ?? Number(from ?? 0);
    prev.current = children;
    const el = inner.current;
    if (!el) return;
    return animateTicker(el, oldVal, children);
  }, [children, from]);

  const setRef = (el: HTMLSpanElement | null) => {
    inner.current = el;
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };

  return (
    <span
      ref={setRef}
      className={cx('og-ticker', className)}
      data-og-ticker=""
      data-og-ticker-from={from}
      suppressHydrationWarning
      {...props}
    >
      {children}
    </span>
  );
});

export const Ticker = OgTicker;
