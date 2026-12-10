'use client';

import { createContext, forwardRef, useContext, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../util.js';

const GroupName = createContext<string | undefined>(undefined);

export interface OgAccordionProps extends ComponentPropsWithoutRef<'div'> {
  /** Only one item open at a time (shared <details name>). */
  single?: boolean;
}

export type AccordionProps = OgAccordionProps;

export const OgAccordion = forwardRef<HTMLDivElement, OgAccordionProps>(function OgAccordion(
  { single, className, ...props },
  ref,
) {
  const name = useId();
  return (
    <GroupName.Provider value={single ? name : undefined}>
      <div ref={ref} className={cx('og-accordion', className)} {...props} />
    </GroupName.Provider>
  );
});

export interface OgAccordionItemProps extends Omit<ComponentPropsWithoutRef<'details'>, 'title'> {
  title: ReactNode;
}

export type AccordionItemProps = OgAccordionItemProps;

export const OgAccordionItem = forwardRef<HTMLDetailsElement, OgAccordionItemProps>(function OgAccordionItem(
  { title, children, ...props },
  ref,
) {
  const name = useContext(GroupName);
  return (
    <details ref={ref} name={name} {...props}>
      <summary>{title}</summary>
      <div className="og-accordion__content">{children}</div>
    </details>
  );
});

export const Accordion = OgAccordion;
export const AccordionItem = OgAccordionItem;
