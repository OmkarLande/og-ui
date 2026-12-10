'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Adds GSAP entrance and scroll-triggered section choreography to component docs pages. */
export function DocsMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { duration: 0.42, ease: 'power3.out' } });
        tl.from('.d-eyebrow, .d-article > h1, .d-lead', {
          autoAlpha: 0,
          y: 12,
          stagger: 0.06,
          clearProps: 'transform,opacity,visibility',
        }).from(
          '.d-sticky',
          {
            autoAlpha: 0,
            y: 8,
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.22',
        );

        const sections = gsap.utils.toArray<HTMLElement>('.d-example', scope.current);
        sections.forEach((sec, idx) => {
          if (idx === 0) return;
          gsap.fromTo(
            sec,
            { opacity: 0.25, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.42,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: sec,
                start: 'top 92%',
                once: true,
              },
            },
          );
        });
      });
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
