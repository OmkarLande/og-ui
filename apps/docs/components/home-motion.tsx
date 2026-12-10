'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { attachComponentMicroMotion } from '../lib/component-micro-motion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * GSAP choreography for the OG UI landing page:
 * - Hero entrance timeline on mount
 * - ScrollTrigger batched/staggered reveals for sections, theme tiles, and install cards
 * - Counter roll-ups for #themes metrics
 * Guarded by gsap.matchMedia() so prefers-reduced-motion users see instant final state.
 */
export function HomeMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanTopHash = () => {
      if (window.location.hash === '#top') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };
    cleanTopHash();
    window.addEventListener('hashchange', cleanTopHash);

    const cleanups: (() => void)[] = [];
    for (const id of ['#motion', '#install']) {
      const section = scope.current?.querySelector(id);
      if (section instanceof HTMLElement) {
        cleanups.push(attachComponentMicroMotion(section));
      }
    }
    return () => {
      window.removeEventListener('hashchange', cleanTopHash);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heroTl = gsap.timeline({ defaults: { duration: 0.55, ease: 'power3.out' } });
        heroTl
          .from('[data-gsap="hero-badge"]', { autoAlpha: 0, y: 12, clearProps: 'transform,opacity,visibility' })
          .from('[data-gsap="hero-title"]', { autoAlpha: 0, y: 18, clearProps: 'transform,opacity,visibility' }, '-=0.38')
          .from('[data-gsap="hero-lead"]', { autoAlpha: 0, y: 14, clearProps: 'transform,opacity,visibility' }, '-=0.40')
          .from('[data-gsap="hero-actions"]', { autoAlpha: 0, y: 12, clearProps: 'transform,opacity,visibility' }, '-=0.38')
          .from('[data-gsap="hero-logos"] > *', { autoAlpha: 0, y: 8, stagger: 0.04, duration: 0.35, clearProps: 'transform,opacity,visibility' }, '-=0.32')
          .from('[data-gsap="hero-stage"]', { autoAlpha: 0, y: 20, scale: 0.98, duration: 0.65, clearProps: 'transform,opacity,visibility' }, '-=0.48');

        const bands = gsap.utils.toArray<HTMLElement>('[data-gsap="band"]', scope.current);
        bands.forEach((band) => {
          const targets = band.querySelectorAll('[data-gsap="reveal"]');
          if (!targets.length) return;
          gsap.fromTo(
            targets,
            { opacity: 0.2, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.48,
              stagger: 0.06,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: band,
                start: 'top 88%',
                once: true,
              },
            },
          );
        });

        const counters = gsap.utils.toArray<HTMLElement>('[data-gsap-count]', scope.current);
        counters.forEach((el) => {
          const target = Number(el.dataset.gsapCount ?? '0');
          const suffix = el.dataset.gsapSuffix ?? '';
          if (!Number.isFinite(target) || target <= 0) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`;
            },
          });
        });
      });
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
