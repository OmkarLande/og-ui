import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgFrameProps extends Omit<ComponentPropsWithoutRef<'figure'>, 'children'> {
  variant?: 'browser' | 'phone';
  /** Your <img> (give it width, height and alt) or next/image. */
  children: ReactNode;
  caption?: ReactNode;
  /** Makes the whole frame a link that lifts and zooms on hover. */
  href?: string;
}

export type FrameProps = OgFrameProps;

export function OgFrame({ variant, children, caption, href, className, ...props }: OgFrameProps) {
  const cls = cx('og-frame', variant && `og-frame--${variant}`, className);
  if (href) {
    return (
      <a className={cls} href={href}>
        {children}
        {caption && <span>{caption}</span>}
      </a>
    );
  }
  return (
    <figure className={cls} {...props}>
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export const Frame = OgFrame;
