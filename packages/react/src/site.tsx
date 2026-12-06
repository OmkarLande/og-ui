import {
  useId,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react';
import { cx, useOgUI } from './util.js';

// og-ui.js adds attributes to some of these elements after load (data-og-*-ready, --og-* progress variables, aria-current on dots).
// Those elements carry suppressHydrationWarning so React does not treat that as a server/client mismatch.

// Building blocks for whole pages: header, footer, section heading, long text, timeline, carousel, framed screenshots.
// Links render as <a> by default. Pass linkComponent (for example next/link) to use your router's.

export interface SiteLink {
  href: string;
  label: ReactNode;
  /** Marks the page you are on (aria-current="page"). */
  current?: boolean;
}

// ---------------------------------------------------------------------------
// Navbar

export interface NavbarProps extends Omit<ComponentPropsWithoutRef<'header'>, 'children'> {
  brand: ReactNode;
  brandHref?: string;
  links: SiteLink[];
  /** Buttons or a theme switcher, on the right. */
  actions?: ReactNode;
  sticky?: boolean;
  /** id of the og-drawer to open from the menu button on small screens. Leave out for no button. */
  menuId?: string;
  linkComponent?: ElementType;
}

export function Navbar({
  brand,
  brandHref = '/',
  links,
  actions,
  sticky,
  menuId,
  linkComponent: Link = 'a',
  className,
  ...props
}: NavbarProps) {
  useOgUI();
  return (
    <header className={cx('og-navbar', sticky && 'og-navbar--sticky', className)} {...props}>
      <Link className="og-navbar__brand" href={brandHref}>
        {brand}
      </Link>
      <nav className="og-navbar__links" aria-label="Primary">
        {links.map((l) => (
          <Link key={l.href} className="og-navbar__link" href={l.href} aria-current={l.current ? 'page' : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
      {actions && <div className="og-navbar__actions">{actions}</div>}
      {menuId && (
        <button
          type="button"
          className="og-button og-button--icon og-navbar__toggle"
          data-og-open={menuId}
          aria-label="Open menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 5h12M3 9h12M3 13h12" />
          </svg>
        </button>
      )}
    </header>
  );
}

// ---------------------------------------------------------------------------
// Footer

export interface FooterGroup {
  heading: string;
  links: SiteLink[];
}

export interface FooterProps extends Omit<ComponentPropsWithoutRef<'footer'>, 'children'> {
  brand: ReactNode;
  /** One short line under the brand. */
  tagline?: ReactNode;
  groups?: FooterGroup[];
  legal?: ReactNode;
  linkComponent?: ElementType;
}

export function Footer({ brand, tagline, groups = [], legal, linkComponent: Link = 'a', className, ...props }: FooterProps) {
  return (
    <footer className={cx('og-footer', className)} {...props}>
      <div className="og-footer__brand">
        <strong>{brand}</strong>
        {tagline && <p>{tagline}</p>}
      </div>
      {groups.map((g) => (
        <nav key={g.heading} className="og-footer__group" aria-label={g.heading}>
          <h2 className="og-footer__heading">{g.heading}</h2>
          {g.links.map((l) => (
            <Link key={l.href} className="og-footer__link" href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      ))}
      {legal && <p className="og-footer__legal">{legal}</p>}
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Section header

export interface SectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  /** Large title for the first section of a page. Use h1 there (headingLevel={1}). */
  hero?: boolean;
  center?: boolean;
  /** A soft accent light behind the header. */
  glow?: boolean;
  headingLevel?: 1 | 2;
}

export function Section({ eyebrow, title, lead, hero, center, glow, headingLevel = 2, className, children, ...props }: SectionProps) {
  const id = useId();
  const Heading = `h${headingLevel}` as 'h1' | 'h2';
  return (
    <section
      aria-labelledby={id}
      className={cx('og-section', hero && 'og-section--hero', center && 'og-section--center', glow && 'og-section--glow', className)}
      {...props}
    >
      <header className="og-section__header">
        {eyebrow && <p className="og-section__eyebrow">{eyebrow}</p>}
        <Heading className="og-section__title" id={id}>
          {title}
        </Heading>
        {lead && <p className="og-section__lead">{lead}</p>}
      </header>
      {children}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Prose and links

/** Styles bare HTML inside it: headings, paragraphs, lists, quotes, code. */
export function Prose({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cx('og-prose', className)} {...props} />;
}

export function TextLink({ className, ...props }: ComponentPropsWithoutRef<'a'>) {
  return <a className={cx('og-link', className)} {...props} />;
}

// ---------------------------------------------------------------------------
// Timeline

export interface TimelineItem {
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

export interface TimelineProps extends Omit<ComponentPropsWithoutRef<'ol'>, 'children'> {
  items: TimelineItem[];
  /** The accent line fills down as the page scrolls and each marker lights as it passes the middle of the screen. */
  progress?: boolean;
}

export function Timeline({ items, progress, className, ...props }: TimelineProps) {
  useOgUI();
  return (
    <ol className={cx('og-timeline', className)} data-og-timeline-progress={progress ? '' : undefined} suppressHydrationWarning {...props}>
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

// ---------------------------------------------------------------------------
// Carousel

export interface CarouselProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** Accessible name, for example "Projects". */
  label: string;
  slides: ReactNode[];
  /** Show part of the next slide. */
  peek?: boolean;
  /** Milliseconds between slides. Off by default; pauses on hover, focus and reduced motion, and shows a pause button. */
  autoplay?: number;
}

/** CSS scroll-snap slides with previous/next, dots and optional autoplay. Swipe and arrow keys work natively. */
export function Carousel({ label, slides, peek, autoplay, className, ...props }: CarouselProps) {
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
          ‹
        </button>
        <div className="og-carousel__dots">
          {slides.map((_, i) => (
            <button key={i} type="button" className="og-carousel__dot" aria-label={`Slide ${i + 1}`} aria-current={i === 0 ? 'true' : 'false'} suppressHydrationWarning />
          ))}
        </div>
        {autoplay ? (
          <button type="button" className="og-button og-button--icon" data-og-carousel-pause="" aria-label="Pause autoplay" aria-pressed="false">
            ⏸
          </button>
        ) : null}
        <button type="button" className="og-button og-button--icon" data-og-carousel-next="" aria-label="Next slide">
          ›
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Frame

export interface FrameProps extends Omit<ComponentPropsWithoutRef<'figure'>, 'children'> {
  variant?: 'browser' | 'phone';
  /** Your <img> (give it width, height and alt) or next/image. */
  children: ReactNode;
  caption?: ReactNode;
  /** Makes the whole frame a link that lifts and zooms on hover. */
  href?: string;
}

export function Frame({ variant, children, caption, href, className, ...props }: FrameProps) {
  const cls = cx('og-frame', variant && `og-frame--${variant}`, className);
  if (href) {
    return (
      <a className={cls} href={href}>
        {children}
        {caption && <span>{caption}</span>}
      </a>
    );
  }
  return (
    <figure className={cls} {...props}>
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// ---------------------------------------------------------------------------
// Hover image list

export interface HoverListItem {
  title: ReactNode;
  href: string;
  /** Short labels under the title, for example the stack. */
  tags?: string[];
  /** The preview shown on hover: your <img> (with width and height, alt="") or next/image. It is decoration. */
  preview: ReactNode;
  /** Text on the right. Default "View project". */
  cta?: ReactNode;
}

export interface HoverListProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  items: HoverListItem[];
  linkComponent?: ElementType;
}

/**
 * Rows with a preview image that follows the pointer. The keyboard gets the preview beside the focused row;
 * touch screens get a small thumbnail per row.
 */
export function HoverList({ items, linkComponent: Link = 'a', className, ...props }: HoverListProps) {
  useOgUI();
  return (
    <div className={cx('og-hover-list', className)} data-og-hover-list="" suppressHydrationWarning {...props}>
      <ul className="og-hover-list__items">
        {items.map((item) => (
          <li key={item.href} className="og-hover-list__item">
            <Link className="og-hover-list__link" href={item.href}>
              <span className="og-hover-list__main">
                <span className="og-hover-list__title">{item.title}</span>
                {item.tags && item.tags.length > 0 && (
                  <span className="og-hover-list__tags">
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                )}
              </span>
              <span className="og-hover-list__cta">
                {item.cta ?? 'View project'}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 11l6-6M6 5h5v5" />
                </svg>
              </span>
            </Link>
            <figure className="og-hover-list__preview" aria-hidden="true">
              {item.preview}
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Link preview

export interface LinkPreviewProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  children: ReactNode;
  /** The picture shown on hover and focus: your <img> (with width, height and alt="") or next/image. It is decoration. */
  preview: ReactNode;
  /** Card width in px. Default 240. */
  width?: number;
}

/**
 * A link that shows a preview picture above it on hover and keyboard focus. The link text must make sense on its
 * own; the picture is hidden from screen readers. Touch screens just get the link.
 */
export function LinkPreview({ children, preview, width = 240, className, style, ...props }: LinkPreviewProps) {
  useOgUI();
  return (
    <a
      className={cx('og-link', 'og-link-preview', className)}
      style={{ '--og-lp-width': `${width}px`, ...style } as CSSProperties}
      suppressHydrationWarning
      {...props}
    >
      {children}
      <span className="og-link-preview__card" aria-hidden="true">
        {preview}
      </span>
    </a>
  );
}
