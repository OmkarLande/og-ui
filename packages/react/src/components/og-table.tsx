import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../util.js';

export type OgTableProps = ComponentPropsWithoutRef<'table'>;

/** The wrapper scrolls sideways on small screens. Use className="og-table__num" on number cells. */
export const OgTable = forwardRef<HTMLTableElement, OgTableProps>(function OgTable({ className, ...props }, ref) {
  return (
    <div className="og-table-wrap">
      <table ref={ref} className={cx('og-table', className)} {...props} />
    </div>
  );
});

export const Table = OgTable;
