'use client';

import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../util.js';
import { OgCard, type OgCardProps } from './og-card.js';

export type OgBentoProps = ComponentPropsWithoutRef<'div'>;

export const OgBento = forwardRef<HTMLDivElement, OgBentoProps>(function OgBento({ className, ...props }, ref) {
  return <div ref={ref} className={cx('og-bento', className)} {...props} />;
});

export interface OgBentoItemProps extends OgCardProps {
  size?: 'wide' | 'tall' | 'large';
}

export type BentoItemProps = OgBentoItemProps;

/** A Card that sits in a Bento grid. */
export const OgBentoItem = forwardRef<HTMLElement, OgBentoItemProps>(function OgBentoItem(
  { size, className, ...props },
  ref,
) {
  return <OgCard ref={ref} className={cx('og-bento__item', size && `og-bento__item--${size}`, className)} {...props} />;
});

export const Bento = OgBento;
export const BentoItem = OgBentoItem;
