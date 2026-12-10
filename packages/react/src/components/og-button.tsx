import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../util.js';

export interface OgButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'primary' | 'ghost' | 'danger';
  size?: 'sm' | 'lg';
  /** Square icon button. Give it an aria-label. */
  icon?: boolean;
  block?: boolean;
  /** Disables interaction and shows an accessible loading spinner. */
  loading?: boolean;
  /** A band of light sweeps across on hover. One call to action a page. */
  shine?: boolean;
}

export type ButtonProps = OgButtonProps;

export const OgButton = forwardRef<HTMLButtonElement, OgButtonProps>(function OgButton(
  { variant, size, icon, block, loading = false, shine, disabled, className, type = 'button', children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        'og-button',
        variant && `og-button--${variant}`,
        size && `og-button--${size}`,
        icon && 'og-button--icon',
        block && 'og-button--block',
        loading && 'og-button--loading',
        shine && 'og-button--shine',
        className,
      )}
      {...props}
    >
      {loading && <span className="og-button__spinner" aria-hidden="true" />}
      {children}
    </button>
  );
});

export const Button = OgButton;
