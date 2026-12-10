'use client';

import { forwardRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgDropzoneProps extends Omit<ComponentPropsWithoutRef<'label'>, 'title' | 'onDrop'> {
  title: ReactNode;
  description?: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles?: (files: File[]) => void;
}

export type DropzoneProps = OgDropzoneProps;

export const OgDropzone = forwardRef<HTMLLabelElement, OgDropzoneProps>(function OgDropzone(
  { title, description, hint, icon, accept, multiple, disabled, onFiles, className, ...props },
  ref,
) {
  useOgUI();
  const [dragging, setDragging] = useState(false);

  return (
    <label
      ref={ref}
      className={cx('og-dropzone', className)}
      data-og-dropzone=""
      data-dragging={dragging ? '' : undefined}
      suppressHydrationWarning
      onDragOver={(e) => {
        if (disabled) return;
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        if (e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget)) return;
        setDragging(false);
      }}
      onDrop={(e) => {
        if (disabled) return;
        e.preventDefault();
        setDragging(false);
        const files = Array.from(e.dataTransfer.files || []);
        if (files.length) onFiles?.(files);
      }}
      {...props}
    >
      <input
        type="file"
        className="og-dropzone__input"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => {
          const files = Array.from(e.target.files || []);
          if (files.length) onFiles?.(files);
        }}
      />
      <span className="og-dropzone__icon" aria-hidden="true">
        {icon}
      </span>
      <span className="og-dropzone__title">{title}</span>
      {description && <span className="og-dropzone__description">{description}</span>}
      {hint && <span className="og-dropzone__hint">{hint}</span>}
    </label>
  );
});

export const Dropzone = OgDropzone;
