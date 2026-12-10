import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx, type OgPalette } from '../util.js';

export interface OgAvatarProps extends Omit<ComponentPropsWithoutRef<'span'>, 'color'> {
  /** Full name: used for the initials and the accessible name. */
  name: string;
  src?: string;
  color?: OgPalette;
  size?: 'sm' | 'lg';
}

export type AvatarProps = OgAvatarProps;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

export const OgAvatar = forwardRef<HTMLSpanElement, OgAvatarProps>(function OgAvatar(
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

export const OgAvatarGroup = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(function OgAvatarGroup(
  { className, ...props },
  ref,
) {
  return <div ref={ref} className={cx('og-avatar-group', className)} {...props} />;
});

export const Avatar = OgAvatar;
export const AvatarGroup = OgAvatarGroup;
