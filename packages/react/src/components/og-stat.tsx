'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode, type Ref } from 'react';
import { cx, useOgUI, type OgPalette } from '../util.js';
import { OgTicker } from './og-ticker.js';

export interface OgStatProps extends Omit<ComponentPropsWithoutRef<'article'>, 'children'> {
  label: ReactNode;
  /** Final displayed value; always animates via OG UI's Ticker (respects prefers-reduced-motion). */
  value: string | number;
  from?: number;
  meta?: ReactNode;
  delta?: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  icon?: ReactNode;
  tint?: OgPalette;
  spotlight?: boolean;
  beam?: boolean;
  href?: string;
}

export type StatProps = OgStatProps;

export const OgStat = forwardRef<HTMLElement, OgStatProps>(function OgStat(
  { label, value, from, meta, delta, trend = 'neutral', icon, tint, spotlight, beam, href, className, ...props },
  ref,
) {
  useOgUI();
  const cls = cx(
    'og-stat',
    tint && `og-stat--tint-${tint}`,
    spotlight && 'og-spotlight',
    beam && 'og-beam',
    className,
  );
  const content = (
    <>
      <div className="og-stat__head">
        <span className="og-stat__label">{label}</span>
        {icon && (
          <span className="og-stat__icon" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
      <div className="og-stat__value">
        <OgTicker {...(from !== undefined ? { from } : {})}>{String(value)}</OgTicker>
      </div>
      {(delta || meta) && (
        <div className="og-stat__meta">
          {delta && (
            <span className={cx('og-stat__delta', trend !== 'neutral' && `og-stat__delta--${trend}`)}>
              {delta}
            </span>
          )}
          {meta && <span>{meta}</span>}
        </div>
      )}
    </>
  );

  if (href) {
    return (
      <a ref={ref as Ref<HTMLAnchorElement>} href={href} className={cls} {...(props as ComponentPropsWithoutRef<'a'>)}>
        {content}
      </a>
    );
  }
  return (
    <article ref={ref} className={cls} {...props}>
      {content}
    </article>
  );
});

export const Stat = OgStat;
