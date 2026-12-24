'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgPromptProps extends ComponentPropsWithoutRef<'textarea'> {
  /** Called with the trimmed text on Enter or the send button. Uncontrolled text is cleared after it. */
  onSend: (text: string) => void;
  /** The send button becomes a stop button and Enter does nothing. */
  busy?: boolean;
  onStop?: () => void;
  /** Accessible name of the text box. */
  label?: string;
  /** OgChips with onRemove. With one attached, the text can be empty. */
  attachments?: ReactNode;
  sendLabel?: string;
  stopLabel?: string;
  /** Tools under the text: buttons, chips, menus. */
  children?: ReactNode;
}

export type PromptProps = OgPromptProps;

/** og-ui.js sends on Enter, adds a line on Shift+Enter and ignores an empty prompt. The ref is the textarea. */
export const OgPrompt = forwardRef<HTMLTextAreaElement, OgPromptProps>(function OgPrompt(
  { onSend, busy, onStop, label = 'Message', attachments, sendLabel = 'Send', stopLabel = 'Stop', className, children, ...props },
  ref,
) {
  useOgUI();
  return (
    <form
      className={cx('og-prompt', className)}
      data-busy={busy ? '' : undefined}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        onSend(form.querySelector('textarea')!.value.trim());
        if (props.value === undefined) form.reset();
      }}
    >
      {attachments && <div className="og-prompt__attachments">{attachments}</div>}
      <textarea ref={ref} className="og-prompt__input" rows={1} aria-label={label} enterKeyHint="send" {...props} />
      <div className="og-prompt__tools">
        {children}
        <button
          type={busy ? 'button' : 'submit'}
          disabled={props.disabled}
          className="og-button og-button--primary og-button--icon og-prompt__send"
          onClick={(e) => {
            if (!busy) return;
            // Without this, a stop that ends `busy` right away turns this click into a submit.
            e.preventDefault();
            onStop?.();
          }}
        >
          <span>{sendLabel}</span>
          <span>{stopLabel}</span>
        </button>
      </div>
    </form>
  );
});

export const Prompt = OgPrompt;
