import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { cx, useOgUI } from './util.js';

type Palette = 1 | 2 | 3 | 4 | 5 | 6;
type Status = 'accent' | 'success' | 'warning' | 'danger';

// ---------------------------------------------------------------------------
// Button

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'primary' | 'ghost' | 'danger';
  size?: 'sm' | 'lg';
  /** Square icon button. Give it an aria-label. */
  icon?: boolean;
  block?: boolean;
  /** A band of light sweeps across on hover. One call to action a page. */
  shine?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, icon, block, shine, className, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'og-button',
        variant && `og-button--${variant}`,
        size && `og-button--${size}`,
        icon && 'og-button--icon',
        block && 'og-button--block',
        shine && 'og-button--shine',
        className,
      )}
      {...props}
    />
  );
});

// ---------------------------------------------------------------------------
// Card

export interface CardProps extends Omit<ComponentPropsWithoutRef<'article'>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  /** Palette tint 1–6. */
  tint?: Palette;
  /** A soft accent light follows the pointer. */
  spotlight?: boolean;
  /** A light travels round the border. One thing a page. */
  beam?: boolean;
}

export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { title, description, footer, tint, spotlight, beam, className, children, ...props },
  ref,
) {
  useOgUI();
  return (
    <article
      ref={ref}
      className={cx('og-card', tint && `og-card--tint-${tint}`, spotlight && 'og-spotlight', beam && 'og-beam', className)}
      {...props}
    >
      {(title || description) && (
        <header className="og-card__header">
          {title && <h3 className="og-card__title">{title}</h3>}
          {description && <p className="og-card__description">{description}</p>}
        </header>
      )}
      {children !== undefined && <div className="og-card__body">{children}</div>}
      {footer && <footer className="og-card__footer">{footer}</footer>}
    </article>
  );
});

// ---------------------------------------------------------------------------
// Form controls

/** Wraps a control in og-field with a label and hint when they are given. */
function Field({ label, hint, children }: { label?: ReactNode; hint?: ReactNode; children: ReactNode }) {
  if (!label && !hint) return <>{children}</>;
  return (
    <label className="og-field">
      {label && <span className="og-label">{label}</span>}
      {children}
      {hint && <span className="og-hint">{hint}</span>}
    </label>
  );
}

export interface InputProps extends ComponentPropsWithoutRef<'input'> {
  label?: ReactNode;
  hint?: ReactNode;
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, invalid, className, ...props },
  ref,
) {
  return (
    <Field label={label} hint={hint}>
      <input
        ref={ref}
        className={cx('og-input', className)}
        aria-invalid={invalid || props['aria-invalid']}
        {...props}
      />
    </Field>
  );
});

export interface SelectProps extends ComponentPropsWithoutRef<'select'> {
  label?: ReactNode;
  hint?: ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, className, ...props },
  ref,
) {
  return (
    <Field label={label} hint={hint}>
      <span className={cx('og-select', className)}>
        <select ref={ref} {...props} />
      </span>
    </Field>
  );
});

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type'> {
  label?: ReactNode;
  /** Shows the dash state. Sets the DOM property, which has no HTML attribute. */
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, indeterminate, className, ...props },
  ref,
) {
  const setRef = (el: HTMLInputElement | null) => {
    if (el) el.indeterminate = !!indeterminate;
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };
  return (
    <label className="og-check">
      <input ref={setRef} type="checkbox" className={cx('og-checkbox', className)} {...props} />
      {label}
    </label>
  );
});

export interface SwitchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'role'> {
  label?: ReactNode;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, className, ...props },
  ref,
) {
  return (
    <label className="og-check">
      <input ref={ref} type="checkbox" role="switch" className={cx('og-switch', className)} {...props} />
      {label}
    </label>
  );
});

export interface SliderProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type'> {
  label?: ReactNode;
}

export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { label, className, style, min = 0, max = 100, ...props },
  ref,
) {
  useOgUI();
  // og-ui.js keeps the fill in sync while dragging; this covers the first render and
  // controlled value changes that don't come from the user.
  const value = Number(props.value ?? props.defaultValue ?? (Number(min) + Number(max)) / 2);
  const span = Number(max) - Number(min);
  const pct = span ? ((value - Number(min)) / span) * 100 : 0;
  return (
    <Field label={label}>
      <input
        ref={ref}
        type="range"
        min={min}
        max={max}
        className={cx('og-slider', className)}
        style={{ '--_value': `${pct}%`, ...style } as CSSProperties}
        {...props}
      />
    </Field>
  );
});

// ---------------------------------------------------------------------------
// Display

export interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  variant?: Status | Palette;
  /** Filled. Documented for variant="accent". */
  solid?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant, solid, className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx('og-badge', variant && `og-badge--${variant}`, solid && 'og-badge--solid', className)}
      {...props}
    />
  );
});

export interface AvatarProps extends Omit<ComponentPropsWithoutRef<'span'>, 'color'> {
  /** Full name: used for the initials and the accessible name. */
  name: string;
  src?: string;
  color?: Palette;
  size?: 'sm' | 'lg';
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { name, src, color, size, className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx('og-avatar', color && `og-avatar--${color}`, size && `og-avatar--${size}`, className)}
      role={src ? undefined : 'img'}
      aria-label={src ? undefined : name}
      {...props}
    >
      {src ? <img src={src} alt={name} /> : initials(name)}
    </span>
  );
});

export interface AlertProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  variant?: Status;
  title?: ReactNode;
}

/** role="status" by default; pass role="alert" only for urgent errors. */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { variant, title, className, children, role = 'status', ...props },
  ref,
) {
  return (
    <div ref={ref} role={role} className={cx('og-alert', variant && `og-alert--${variant}`, className)} {...props}>
      {title && <p className="og-alert__title">{title}</p>}
      {children && <p className="og-alert__description">{children}</p>}
    </div>
  );
});

/** Leave out value for an indeterminate bar. Give it an aria-label. */
export const Progress = forwardRef<HTMLProgressElement, ComponentPropsWithoutRef<'progress'>>(function Progress(
  { className, max = 100, ...props },
  ref,
) {
  return <progress ref={ref} max={max} className={cx('og-progress', className)} {...props} />;
});

export interface SkeletonProps extends ComponentPropsWithoutRef<'div'> {
  shape?: 'text' | 'circle';
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { shape, className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx('og-skeleton', shape && `og-skeleton--${shape}`, className)}
      {...props}
    />
  );
});

/** The wrapper scrolls sideways on small screens. Use className="og-table__num" on number cells. */
export const Table = forwardRef<HTMLTableElement, ComponentPropsWithoutRef<'table'>>(function Table(
  { className, ...props },
  ref,
) {
  return (
    <div className="og-table-wrap">
      <table ref={ref} className={cx('og-table', className)} {...props} />
    </div>
  );
});

// ---------------------------------------------------------------------------
// Kbd

export const Kbd = forwardRef<HTMLElement, ComponentPropsWithoutRef<'kbd'>>(function Kbd({ className, ...props }, ref) {
  return <kbd ref={ref} className={cx('og-kbd', className)} {...props} />;
});

// ---------------------------------------------------------------------------
// Marquee

export interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  /** The items, each rendered in an <li>. They are drawn twice for the loop; the copy is hidden from screen readers. */
  items: ReactNode[];
  /** Seconds for one loop. Default 40. */
  duration?: number;
  reverse?: boolean;
  vertical?: boolean;
  /** Stops the motion (wire it to a pause button for WCAG 2.2.2). */
  paused?: boolean;
}

export const Marquee = forwardRef<HTMLDivElement, MarqueeProps>(function Marquee(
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

// ---------------------------------------------------------------------------
// Ticker

export interface TickerProps extends ComponentPropsWithoutRef<'span'> {
  /** The final text, e.g. "₹12,800". It renders as is on the server and under reduced motion. */
  children: string;
  /** Count from this number. Default 0. */
  from?: number;
}

/** A number that counts up once, the first time it scrolls into view. */
export const Ticker = forwardRef<HTMLSpanElement, TickerProps>(function Ticker({ from, className, ...props }, ref) {
  useOgUI();
  return <span ref={ref} className={cx('og-ticker', className)} data-og-ticker="" data-og-ticker-from={from} {...props} />;
});

// ---------------------------------------------------------------------------
// Bento

export const Bento = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(function Bento({ className, ...props }, ref) {
  return <div ref={ref} className={cx('og-bento', className)} {...props} />;
});

export interface BentoItemProps extends CardProps {
  size?: 'wide' | 'tall' | 'large';
}

/** A Card that sits in a Bento grid. */
export const BentoItem = forwardRef<HTMLElement, BentoItemProps>(function BentoItem({ size, className, ...props }, ref) {
  return <Card ref={ref} className={cx('og-bento__item', size && `og-bento__item--${size}`, className)} {...props} />;
});
