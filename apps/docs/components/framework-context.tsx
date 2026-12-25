'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { FrameworkId } from '../lib/framework-list';

const STORAGE_KEY = 'og-docs-framework';

interface FrameworkState {
  framework: FrameworkId;
  setFramework: (fw: FrameworkId) => void;
}

const FrameworkContext = createContext<FrameworkState | null>(null);

export function FrameworkProvider({ children }: { children: ReactNode }) {
  const [framework, setFrameworkState] = useState<FrameworkId>('react');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as FrameworkId | null;
      if (saved === 'react' || saved === 'nextjs' || saved === 'vue' || saved === 'angular' || saved === 'html') {
        setFrameworkState(saved);
      }
    } catch {
      /* ignore storage access errors */
    }
  }, []);

  const setFramework = (fw: FrameworkId) => {
    setFrameworkState(fw);
    try {
      window.localStorage.setItem(STORAGE_KEY, fw);
    } catch {
      /* ignore storage access errors */
    }
  };

  return <FrameworkContext.Provider value={{ framework, setFramework }}>{children}</FrameworkContext.Provider>;
}

export function useFramework(): FrameworkState {
  const ctx = useContext(FrameworkContext);
  if (!ctx) return { framework: 'react', setFramework: () => {} };
  return ctx;
}
