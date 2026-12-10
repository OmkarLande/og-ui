'use client';

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx, useOgUI } from '../util.js';

const PrevIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 12 6 8l4-4" />
  </svg>
);

const NextIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 12 4-4-4-4" />
  </svg>
);

const PauseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
    <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
  </svg>
);

export interface OgCarouselProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** Accessible name, for example "Projects". */
  label: string;
  slides: ReactNode[];
  /** Show part of the next slide. */
  peek?: boolean;
  /** Milliseconds between slides. Off by default; pauses on hover, focus and reduced motion, and shows a pause button. */
  autoplay?: number;
}

export type CarouselProps = OgCarouselProps;

/** CSS scroll-snap slides with previous/next, dots and optional autoplay. Swipe and arrow keys work natively. */
export function OgCarousel({ label, slides, peek, autoplay, className, ...props }: OgCarouselProps) {
  useOgUI();
  return (
    <div
      className={cx('og-carousel', peek && 'og-carousel--peek', className)}
      data-og-carousel=""
      data-og-autoplay={autoplay || undefined}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      suppressHydrationWarning
      {...props}
    >
      {/* The track scrolls, so it must be reachable by keyboard. */}
      <div className="og-carousel__track" tabIndex={0} aria-label={`${label} slides`}>
        {slides.map((slide, i) => (
          <div key={i} className="og-carousel__slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            {slide}
          </div>
        ))}
      </div>
      <div className="og-carousel__controls">
        <button type="button" className="og-button og-button--icon" data-og-carousel-prev="" aria-label="Previous slide">
          <PrevIcon />
        </button>
        <div className="og-carousel__dots">
          {slides.map((_, i) => (
            <button key={i} type="button" className="og-carousel__dot" aria-label={`Slide ${i + 1}`} aria-current={i === 0 ? 'true' : 'false'} suppressHydrationWarning />
          ))}
        </div>
        {autoplay ? (
          <button type="button" className="og-button og-button--icon" data-og-carousel-pause="" aria-label="Pause autoplay" aria-pressed="false">
            <PauseIcon />
          </button>
        ) : null}
        <button type="button" className="og-button og-button--icon" data-og-carousel-next="" aria-label="Next slide">
          <NextIcon />
        </button>
      </div>
    </div>
  );
}

export const Carousel = OgCarousel;
