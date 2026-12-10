'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode, type Ref } from 'react';
import { cx, type OgPalette, type OgStatusVariant } from '../util.js';

export interface OgChipProps extends ComponentPropsWithoutRef<'span'> {
  variant?: OgStatusVariant | OgPalette;
  active?: boolean;
  dot?: boolean;
  icon?: ReactNode;
  count?: ReactNode;
  href?: string;
  onRemove?: () => void;
  removeLabel?: string;
}

export type ChipProps = OgChipProps;

export const OgChip = forwardRef<HTMLElement, OgChipProps>(function OgChip(
  { variant, active, dot, icon, count, href, onRemove, removeLabel = 'Remove', onClick, className, children, ...props },
  ref,
) {
  const cls = cx('og-chip', variant && `og-chip--${variant}`, active && 'og-chip--active', className);
  const inner = (
    <>
      {dot && <span className="og-chip__dot" aria-hidden="true" />}
      {icon && (
        <span className="og-chip__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {count !== undefined && <span className="og-chip__count">{count}</span>}
      {onRemove && (
        <button
          type="button"
          className="og-chip__remove"
          aria-label={removeLabel}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        />
      )}
    </>
  );

  if (href) {
    return (
      <a ref={ref as Ref<HTMLAnchorElement>} href={href} className={cls} {...(props as ComponentPropsWithoutRef<'a'>)}>
        {inner}
      </a>
    );
  }
  if (onClick && !onRemove) {
    return (
      <button
        ref={ref as Ref<HTMLButtonElement>}
        type="button"
        className={cls}
        onClick={onClick as unknown as ComponentPropsWithoutRef<'button'>['onClick']}
        {...(props as ComponentPropsWithoutRef<'button'>)}
      >
        {inner}
      </button>
    );
  }
  return (
    <span ref={ref as Ref<HTMLSpanElement>} className={cls} onClick={onClick} {...props}>
      {inner}
    </span>
  );
});

export const Chip = OgChip;
