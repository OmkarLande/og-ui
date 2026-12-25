'use client';

import { useEffect } from 'react';

/** Drops "#top" from the address after the skip link is used. */
export function TopHash() {
  useEffect(() => {
    const clean = () => {
      if (window.location.hash === '#top') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };
    clean();
    window.addEventListener('hashchange', clean);
    return () => window.removeEventListener('hashchange', clean);
  }, []);

  return null;
}
