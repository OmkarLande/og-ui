'use client';

import { useEffect, useRef } from 'react';
import { initOgUI, ogToast } from '@og-ui/core/og-ui.js';
import { usePreviewTheme } from './theme-context';

type ToastOptions = Parameters<typeof ogToast>[1];

/** Starts og-ui.js once and exposes ogToast for the toast demo's plain-HTML buttons. */
export function OgInit() {
  const site = usePreviewTheme();
  const siteRef = useRef(site);
  siteRef.current = site;

  useEffect(() => {
    initOgUI();
    let lastTarget: Element | null = null;
    const capture = (e: Event) => {
      if (e.target instanceof Element) lastTarget = e.target;
    };
    document.addEventListener('pointerdown', capture, true);
    document.addEventListener('click', capture, true);
    document.addEventListener('keydown', capture, true);

    (window as unknown as { ogToast: typeof ogToast }).ogToast = (title: string, options: ToastOptions = {}) => {
      const origin = options?.source ?? lastTarget ?? document.activeElement;
      const scoped =
        origin instanceof Element ? origin.closest('[data-og-theme]') : null;
      const hasScoped = scoped && scoped !== document.documentElement;
      if (hasScoped || options?.theme) {
        return ogToast(title, options);
      }
      return ogToast(title, {
        ...options,
        theme: siteRef.current.theme,
        mode: siteRef.current.mode,
      });
    };

    return () => {
      document.removeEventListener('pointerdown', capture, true);
      document.removeEventListener('click', capture, true);
      document.removeEventListener('keydown', capture, true);
    };
  }, []);

  return null;
}
