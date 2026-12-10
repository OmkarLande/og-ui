import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../util.js';

export interface OgSectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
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

export type SectionProps = OgSectionProps;

export function OgSection({
  eyebrow,
  title,
  lead,
  hero,
  center,
  glow,
  headingLevel = 2,
  className,
  children,
  ...props
}: OgSectionProps) {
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

export const Section = OgSection;
