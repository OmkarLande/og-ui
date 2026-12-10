import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../util.js';

export interface OgSkeletonProps extends ComponentPropsWithoutRef<'div'> {
  shape?: 'text' | 'circle';
}

export type SkeletonProps = OgSkeletonProps;

export const OgSkeleton = forwardRef<HTMLDivElement, OgSkeletonProps>(function OgSkeleton(
  { shape, className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx('og-skeleton', shape && `og-skeleton--${shape}`, className)}
      {...props}
    />
  );
});

export const Skeleton = OgSkeleton;
