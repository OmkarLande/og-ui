import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgEmptyStateProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  compact?: boolean;
}

export type EmptyStateProps = OgEmptyStateProps;

export const OgEmptyState = forwardRef<HTMLDivElement, OgEmptyStateProps>(function OgEmptyState(
  { icon, title, description, actions, compact, className, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx('og-empty-state', compact && 'og-empty-state--compact', className)} {...props}>
      {icon && (
        <div className="og-empty-state__icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="og-empty-state__title">{title}</h3>
      {description && <p className="og-empty-state__description">{description}</p>}
      {actions && <div className="og-empty-state__actions">{actions}</div>}
    </div>
  );
});

export const EmptyState = OgEmptyState;
