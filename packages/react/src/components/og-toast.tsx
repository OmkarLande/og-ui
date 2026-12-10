'use client';

import { ogToast } from '@og-ui/core/og-ui.js';
import { useOgUI } from '../util.js';

/** Returns ogToast: toast('Saved', { variant: 'success', description: '…' }). Returns a dismiss function. */
export function useOgToast() {
  useOgUI();
  return ogToast;
}

export const useToast = useOgToast;
