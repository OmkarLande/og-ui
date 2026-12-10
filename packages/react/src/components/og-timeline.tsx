'use client';

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

export interface OgTimelineItem {
  /** Visible date or range, for example "Jun 2024 to now". */
  time: string;
  /** Machine-readable date for <time>, for example "2024-06". */
  dateTime?: string;
  title: ReactNode;
  /** Under the title, for example the company. */
  subtitle?: ReactNode;
  /** A short chip next to the subtitle, for example "1 yr 5 mo". */
  badge?: ReactNode;
  /** A company logo: your <img> (with width, height and alt) or next/image. It is contained, never cropped. */
  logo?: ReactNode;
  body?: ReactNode;
  /** Bullet points under the title. */
  points?: ReactNode[];
  /** Marks the current role: a filled marker with a ring. */
  current?: boolean;
}

export type TimelineItem = OgTimelineItem;

export interface OgTimelineProps extends Omit<ComponentPropsWithoutRef<'ol'>, 'children'> {
  items: OgTimelineItem[];
  /** The accent line fills down as the page scrolls and each marker lights as it passes the middle of the screen. */
  progress?: boolean;
  /** Render milestones side by side from 48rem upward while staying vertical on small screens. */
  orientation?: 'vertical' | 'horizontal';
  /** Automatically advance active step on an interval (ms when number, 2600ms when true). Ideal for horizontal timelines. */
  autoPlay?: boolean | number;
}

export type TimelineProps = OgTimelineProps;

export function OgTimeline({
  items,
  progress,
  orientation = 'vertical',
  autoPlay,
  className,
  ...props
}: OgTimelineProps) {
  useOgUI();
  return (
    <ol
      className={cx('og-timeline', orientation === 'horizontal' && 'og-timeline--horizontal', className)}
      data-og-timeline-progress={progress ? '' : undefined}
      data-og-timeline-auto={autoPlay ? (typeof autoPlay === 'number' ? String(autoPlay) : '') : undefined}
      suppressHydrationWarning
      {...props}
    >
      {items.map((item, i) => (
        <li key={i} className="og-timeline__item" aria-current={item.current ? 'step' : undefined} suppressHydrationWarning>
          <span className="og-timeline__marker" aria-hidden="true" />
          <time className="og-timeline__time" dateTime={item.dateTime}>
            {item.time}
          </time>
          <div className="og-timeline__content">
            <div className="og-timeline__head">
              {item.logo && <span className="og-timeline__logo">{item.logo}</span>}
              <div>
                <h3 className="og-timeline__title">{item.title}</h3>
                {(item.subtitle || item.badge) && (
                  <p className="og-timeline__sub">
                    {item.subtitle}
                    {item.badge && <span className="og-badge og-badge--accent">{item.badge}</span>}
                  </p>
                )}
              </div>
            </div>
            {item.body && <p className="og-timeline__body">{item.body}</p>}
            {item.points && item.points.length > 0 && (
              <ul className="og-timeline__list">
                {item.points.map((p, n) => (
                  <li key={n}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export const Timeline = OgTimeline;
