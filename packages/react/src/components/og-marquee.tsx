import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgMarqueeProps extends ComponentPropsWithoutRef<'div'> {
  /** The items, each rendered in an <li>. They are drawn twice for the loop; the copy is hidden from screen readers. */
  items: ReactNode[];
  /** Seconds for one loop. Default 40. */
  duration?: number;
  reverse?: boolean;
  vertical?: boolean;
  /** Stops the motion (wire it to a pause button for WCAG 2.2.2). */
  paused?: boolean;
}

export type MarqueeProps = OgMarqueeProps;

export const OgMarquee = forwardRef<HTMLDivElement, OgMarqueeProps>(function OgMarquee(
  { items, duration, reverse, vertical, paused, className, style, ...props },
  ref,
) {
  const track = (copy: boolean) => (
    <ul className="og-marquee__track" aria-hidden={copy || undefined}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
  return (
    <div
      ref={ref}
      className={cx('og-marquee', reverse && 'og-marquee--reverse', vertical && 'og-marquee--vertical', className)}
      data-paused={paused || undefined}
      style={duration ? ({ '--og-marquee-duration': `${duration}s`, ...style } as CSSProperties) : style}
      {...props}
    >
      {track(false)}
      {track(true)}
    </div>
  );
});

export const Marquee = OgMarquee;
