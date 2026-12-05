'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Mode = 'light' | 'dark';
interface PreviewTheme {
  theme: string;
  mode: Mode;
  setTheme: (t: string) => void;
  setMode: (m: Mode) => void;
}

const Ctx = createContext<PreviewTheme>({ theme: 'clean', mode: 'light', setTheme: () => {}, setMode: () => {} });

/** The theme and mode every preview frame on the site shows, remembered per browser. */
export function PreviewThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('clean');
  const [mode, setMode] = useState<Mode>('light');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('og-docs') ?? '{}');
      if (saved.theme) setTheme(saved.theme);
      if (saved.mode) setMode(saved.mode);
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem('og-docs', JSON.stringify({ theme, mode }));
    } catch {}
  }, [theme, mode]);

  return <Ctx.Provider value={{ theme, mode, setTheme, setMode }}>{children}</Ctx.Provider>;
}

export const usePreviewTheme = () => useContext(Ctx);
