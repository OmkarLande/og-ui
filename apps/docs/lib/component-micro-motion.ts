import gsap from 'gsap';
import { animateTicker } from '@og-ui/core/og-ui.js';

const PRESS_SELECTOR = '.og-button, .og-chip, .og-pagination__page';
const MAGNETIC_SELECTOR = '.og-button--primary, .og-button--icon';
const BENTO_SELECTOR = '.og-bento__item';
const LIFT_SELECTOR = '.og-stat, .og-card';
const POP_SELECTOR = '.og-badge, .og-chip, .og-kbd';
const AVATAR_GROUP_ITEM = '.og-avatar-group .og-avatar';
const CHECK_SELECTOR = '.og-switch, .og-checkbox, .og-radio';
const TICKER_HOST_SELECTOR = '.collage-ticker-card, .og-stat, .og-card, [data-og-ticker]';

/**
 * Attaches lightweight, GPU-composited GSAP micro-interactions via event delegation
 * to any live OG UI container. Gated by prefers-reduced-motion and safe for SSR/dynamic HTML.
 */
export function attachComponentMicroMotion(root: HTMLElement): () => void {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const finePointer = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const tickerCancels = new Map<HTMLElement, () => void>();

    root.querySelectorAll('[data-og-ticker]').forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      const text = node.textContent?.trim();
      if (text && !node.dataset.ogTickerFinal) {
        node.dataset.ogTickerFinal = text;
      }
    });

    const getHoverTarget = (
      target: EventTarget | null,
    ): { el: HTMLElement; kind: 'avatar' | 'pop' | 'bento' | 'lift' } | null => {
      if (!(target instanceof Element)) return null;
      const avatar = target.closest(AVATAR_GROUP_ITEM);
      if (avatar instanceof HTMLElement) return { el: avatar, kind: 'avatar' };

      const pop = target.closest(POP_SELECTOR);
      if (pop instanceof HTMLElement) return { el: pop, kind: 'pop' };

      const bento = target.closest(BENTO_SELECTOR);
      if (bento instanceof HTMLElement) return { el: bento, kind: 'bento' };

      const lift = target.closest(LIFT_SELECTOR);
      if (lift instanceof HTMLElement && !lift.closest('.og-dialog, .og-drawer')) {
        return { el: lift, kind: 'lift' };
      }
      return null;
    };

    const replayTickerHover = (target: EventTarget | null, relatedTarget: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      const host = target.closest(TICKER_HOST_SELECTOR);
      if (!(host instanceof HTMLElement)) return;
      if (relatedTarget instanceof Node && host.contains(relatedTarget)) return;

      const ticker = host.matches('[data-og-ticker]') ? host : host.querySelector('[data-og-ticker]');
      if (!(ticker instanceof HTMLElement)) return;
      if (ticker.closest('[data-paused]')) return;

      const finalText = ticker.dataset.ogTickerFinal ?? ticker.textContent?.trim() ?? '';
      if (!finalText) return;
      ticker.dataset.ogTickerFinal = finalText;

      tickerCancels.get(ticker)?.();
      const cancel = animateTicker(ticker, 0, finalText, 750);
      tickerCancels.set(ticker, cancel);

      gsap.fromTo(
        ticker,
        { scale: 0.95 },
        {
          scale: 1,
          duration: 0.32,
          ease: 'back.out(2.2)',
          overwrite: 'auto',
          clearProps: 'transform',
        },
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const btn = e.target.closest(PRESS_SELECTOR);
      if (!(btn instanceof HTMLElement)) return;
      if (btn.matches(':disabled, [aria-disabled="true"]')) return;

      gsap.to(btn, {
        scale: 0.96,
        duration: 0.1,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const releasePress = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const btn = e.target.closest(PRESS_SELECTOR);
      if (!(btn instanceof HTMLElement)) return;
      if (btn.matches(':disabled, [aria-disabled="true"]')) return;

      gsap.to(btn, {
        scale: 1,
        duration: 0.28,
        ease: 'back.out(2.2)',
        overwrite: 'auto',
        clearProps: 'transform',
      });
    };

    const onPointerOver = (e: PointerEvent) => {
      if (!finePointer) return;
      replayTickerHover(e.target, e.relatedTarget);

      const hit = getHoverTarget(e.target);
      if (!hit) return;
      if (e.relatedTarget instanceof Node && hit.el.contains(e.relatedTarget)) return;

      if (hit.kind === 'avatar') {
        gsap.to(hit.el, {
          y: -4,
          scale: 1.08,
          duration: 0.22,
          ease: 'back.out(2.2)',
          overwrite: 'auto',
        });
      } else if (hit.kind === 'pop') {
        gsap.to(hit.el, {
          scale: 1.05,
          duration: 0.18,
          ease: 'back.out(2.2)',
          overwrite: 'auto',
        });
      } else if (hit.kind === 'bento') {
        gsap.to(hit.el, {
          y: -4,
          scale: 1.025,
          duration: 0.22,
          ease: 'back.out(1.8)',
          overwrite: 'auto',
        });
      } else {
        gsap.to(hit.el, {
          y: -2,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const onPointerOut = (e: PointerEvent) => {
      if (!finePointer) return;

      if (e.target instanceof Element) {
        const mag = e.target.closest(MAGNETIC_SELECTOR);
        if (mag instanceof HTMLElement && (!e.relatedTarget || !(e.relatedTarget instanceof Node) || !mag.contains(e.relatedTarget))) {
          gsap.to(mag, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.34,
            ease: 'power3.out',
            overwrite: 'auto',
            clearProps: 'transform',
          });
        }
      }

      const hit = getHoverTarget(e.target);
      if (!hit) return;
      if (e.relatedTarget instanceof Node && hit.el.contains(e.relatedTarget)) return;

      gsap.to(hit.el, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
        clearProps: 'transform',
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer || !(e.target instanceof Element)) return;
      const btn = e.target.closest(MAGNETIC_SELECTOR);
      if (!(btn instanceof HTMLElement) || btn.matches(':disabled, [aria-disabled="true"]')) return;

      const rect = btn.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
      const ry = ((e.clientY - rect.top) / rect.height - 0.5) * 4;

      gsap.to(btn, {
        x: rx,
        y: ry,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onChange = (e: Event) => {
      if (!(e.target instanceof Element)) return;
      const check = e.target.closest(CHECK_SELECTOR);
      if (!(check instanceof HTMLElement)) return;

      gsap.fromTo(
        check,
        { scale: 0.88 },
        {
          scale: 1,
          duration: 0.3,
          ease: 'back.out(2.6)',
          overwrite: 'auto',
          clearProps: 'transform',
        },
      );
    };

    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;

      const tab = e.target.closest('.og-tabs__tab, .og-segmented__item');
      if (tab instanceof HTMLElement) {
        gsap.fromTo(
          tab,
          { scale: 0.96 },
          { scale: 1, duration: 0.24, ease: 'back.out(2.2)', overwrite: 'auto', clearProps: 'transform' },
        );
        const tabs = tab.closest('.og-tabs');
        if (tabs) {
          requestAnimationFrame(() => {
            const panel = tabs.querySelector('.og-tabs__panel:not([hidden])');
            if (panel instanceof HTMLElement) {
              gsap.fromTo(
                panel,
                { opacity: 0, y: 6 },
                { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform,opacity' },
              );
            }
          });
        }
      }

      const openTrigger = e.target.closest('[data-og-open]');
      if (openTrigger instanceof HTMLElement) {
        const id = openTrigger.getAttribute('data-og-open');
        const dialog = id ? document.getElementById(id) : null;
        if (dialog instanceof HTMLDialogElement) {
          requestAnimationFrame(() => {
            if (!dialog.open) return;
            gsap.fromTo(
              dialog,
              { opacity: 0, y: 10, scale: 0.97 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.26,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'transform,opacity',
              },
            );
          });
        }
      }
    };

    const onToggle = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLDetailsElement && target.open && target.closest('.og-accordion')) {
        const content = target.querySelector('.og-accordion__content');
        if (content instanceof HTMLElement) {
          gsap.fromTo(
            content,
            { opacity: 0, y: -5 },
            { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform,opacity' },
          );
        }
        return;
      }

      if (target instanceof HTMLElement && target.hasAttribute('popover')) {
        const toggleEvent = e as ToggleEvent;
        if (toggleEvent.newState !== 'open') return;
        gsap.fromTo(
          target,
          { opacity: 0.4, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform,opacity' },
        );
        const items = target.querySelectorAll('.og-menu__item, .og-command__item');
        if (items.length) {
          gsap.fromTo(
            items,
            { opacity: 0, x: -4 },
            {
              opacity: 1,
              x: 0,
              duration: 0.18,
              stagger: 0.02,
              ease: 'power2.out',
              overwrite: 'auto',
              clearProps: 'transform,opacity',
            },
          );
        }
      }
    };

    root.addEventListener('pointerdown', onPointerDown, true);
    root.addEventListener('pointerup', releasePress, true);
    root.addEventListener('pointercancel', releasePress, true);
    root.addEventListener('pointerover', onPointerOver);
    root.addEventListener('pointerout', onPointerOut);
    root.addEventListener('pointermove', onPointerMove);
    root.addEventListener('change', onChange);
    root.addEventListener('click', onClick);
    root.addEventListener('toggle', onToggle, true);

    return () => {
      tickerCancels.forEach((cancel) => cancel());
      tickerCancels.clear();
      root.removeEventListener('pointerdown', onPointerDown, true);
      root.removeEventListener('pointerup', releasePress, true);
      root.removeEventListener('pointercancel', releasePress, true);
      root.removeEventListener('pointerover', onPointerOver);
      root.removeEventListener('pointerout', onPointerOut);
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('change', onChange);
      root.removeEventListener('click', onClick);
      root.removeEventListener('toggle', onToggle, true);
    };
  });

  return () => mm.revert();
}
