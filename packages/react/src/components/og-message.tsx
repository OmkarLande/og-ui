'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgMessageListProps extends ComponentPropsWithoutRef<'div'> {
  label?: string;
}

export type MessageListProps = OgMessageListProps;

/** The conversation. New messages are read out politely (role="log"). */
export const OgMessageList = forwardRef<HTMLDivElement, OgMessageListProps>(function OgMessageList(
  { label = 'Conversation', className, ...props },
  ref,
) {
  return <div ref={ref} role="log" aria-label={label} className={cx('og-message-list', className)} {...props} />;
});

export interface OgMessageProps extends ComponentPropsWithoutRef<'article'> {
  from?: 'user' | 'assistant';
  /** Shown above the text, and the message's accessible name. */
  name?: string;
  time?: ReactNode;
  /** An OgAvatar, usually size="sm". */
  avatar?: ReactNode;
  /** OgSteps, between the name and the text. */
  steps?: ReactNode;
  /** thinking: no words yet. streaming: still writing, read out when it ends. */
  status?: 'thinking' | 'streaming';
  thinkingLabel?: ReactNode;
  /** Adds a copy button for this text, e.g. the answer's Markdown. */
  copyText?: string;
  copyLabel?: string;
  /** More buttons after the copy button. */
  actions?: ReactNode;
}

export type MessageProps = OgMessageProps;

export const OgMessage = forwardRef<HTMLElement, OgMessageProps>(function OgMessage(
  {
    from = 'assistant',
    name,
    time,
    avatar,
    steps,
    status,
    thinkingLabel = 'Thinking…',
    copyText,
    copyLabel = 'Copy',
    actions,
    className,
    children,
    ...props
  },
  ref,
) {
  useOgUI();
  return (
    <article
      ref={ref}
      aria-label={name ?? (from === 'user' ? 'You' : 'Assistant')}
      className={cx('og-message', from === 'user' && 'og-message--user', className)}
      {...props}
    >
      {avatar}
      <div className="og-message__main">
        {(name || time) && (
          <header className="og-message__header">
            {name && <span className="og-message__name">{name}</span>}
            {time && <time className="og-message__time">{time}</time>}
          </header>
        )}
        {steps}
        {status === 'thinking' ? (
          <div className="og-status og-status--accent og-status--pulse" role="status">
            <span className="og-status__dot" aria-hidden="true" />
            <span className="og-status__label">{thinkingLabel}</span>
          </div>
        ) : (
          <div className="og-message__body og-prose" aria-busy={status === 'streaming' || undefined}>
            {children}
          </div>
        )}
        {!status && (copyText || actions) && (
          <footer className="og-message__actions">
            {copyText && (
              <button
                type="button"
                className="og-button og-button--ghost og-button--sm og-button--icon og-message__copy"
                data-og-copy={copyText}
                aria-label={copyLabel}
              />
            )}
            {actions}
          </footer>
        )}
      </div>
    </article>
  );
});

export const Message = OgMessage;
export const MessageList = OgMessageList;
