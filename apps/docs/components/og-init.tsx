'use client';

import { useEffect } from 'react';
import { initOgUI, ogToast } from '@og-ui/core/og-ui.js';

/** Starts og-ui.js once and exposes ogToast for the toast demo's plain-HTML buttons. */
export function OgInit() {
  useEffect(() => {
    initOgUI();
    (window as unknown as { ogToast: typeof ogToast }).ogToast = ogToast;
  }, []);
  return null;
}
