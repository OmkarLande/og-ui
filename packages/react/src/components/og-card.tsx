'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI, type OgPalette } from '../util.js';

export interface OgCardProps extends Omit<ComponentPropsWithoutRef<'article'>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  media?: ReactNode;
  footer?: ReactNode;
  /** Palette tint 1–6. */
  tint?: OgPalette;
  /** A soft accent light follows the pointer. */
  spotlight?: boolean;
  /** A light travels round the border. One thing a page. */
  beam?: boolean;
}

export type CardProps = OgCardProps;

export const OgCard = forwardRef<HTMLElement, OgCardProps>(function OgCard(
  { title, description, media, footer, tint, spotlight, beam, className, children, ...props },
  ref,
) {
  useOgUI();
  return (
    <article
      ref={ref}
      className={cx('og-card', tint && `og-card--tint-${tint}`, spotlight && 'og-spotlight', beam && 'og-beam', className)}
      {...props}
    >
      {media}
      {(title || description) && (
        <header className="og-card__header">
          {title && <h3 className="og-card__title">{title}</h3>}
          {description && <p className="og-card__description">{description}</p>}
        </header>
      )}
      {children !== undefined && <div className="og-card__body">{children}</div>}
      {footer && <footer className="og-card__footer">{footer}</footer>}
    </article>
  );
});

export const Card = OgCard;
