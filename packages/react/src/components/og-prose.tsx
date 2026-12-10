import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../util.js';

/** Styles bare HTML inside it: headings, paragraphs, lists, quotes, code. */
export function OgProse({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cx('og-prose', className)} {...props} />;
}

export function OgTextLink({ className, ...props }: ComponentPropsWithoutRef<'a'>) {
  return <a className={cx('og-link', className)} {...props} />;
}

export const Prose = OgProse;
export const TextLink = OgTextLink;
