'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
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

  return (
    <label
      ref={ref}
      className={cx('og-dropzone', className)}
      data-og-dropzone=""
      suppressHydrationWarning
      {...props}
    >
      <input
        type="file"
        className="og-dropzone__input"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        // og-ui.js puts dropped files in this input and fires its change event.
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
