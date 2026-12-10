'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Mode = 'light' | 'dark';
export type Backdrop = 'theme' | 'photo' | 'grid' | 'dots';
export type Density = 'comfortable' | 'compact';

export const MONO_ACCENT = 'mono';
const STORAGE_KEY = 'og-docs-v3';

export function resolvePreviewAccent(
  accent: string | null,
  contrast: string | null,
  mode: Mode,
): { color: string; contrast: string } | null {
  if (accent === null) return null;
  if (accent === MONO_ACCENT) {
    return mode === 'dark' ? { color: '#fafafa', contrast: '#09090b' } : { color: '#18181b', contrast: '#ffffff' };
  }
  return { color: accent, contrast: contrast ?? '#ffffff' };
}

interface PreviewTheme {
  theme: string;
  mode: Mode;
  accent: string | null;
  accentContrast: string | null;
  backdrop: Backdrop;
  density: Density;
  setTheme: (t: string) => void;
  setMode: (m: Mode) => void;
  setAccent: (color: string | null, contrast?: string | null) => void;
  setBackdrop: (b: Backdrop) => void;
  setDensity: (d: Density) => void;
}

const Ctx = createContext<PreviewTheme>({
  theme: 'clean',
  mode: 'dark',
  accent: MONO_ACCENT,
  accentContrast: null,
  backdrop: 'theme',
  density: 'comfortable',
  setTheme: () => {},
  setMode: () => {},
  setAccent: () => {},
  setBackdrop: () => {},
  setDensity: () => {},
});

/** The theme, mode, accent, backdrop and density every preview frame on the site shows, remembered per browser. */
export function PreviewThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('clean');
  const [mode, setMode] = useState<Mode>('dark');
  const [accent, setAccentValue] = useState<string | null>(MONO_ACCENT);
  const [accentContrast, setAccentContrast] = useState<string | null>(null);
  const [backdrop, setBackdrop] = useState<Backdrop>('theme');
  const [density, setDensity] = useState<Density>('comfortable');

  const setAccent = (color: string | null, contrast: string | null = null) => {
    setAccentValue(color);
    setAccentContrast(color && color !== MONO_ACCENT ? (contrast ?? '#ffffff') : null);
  };

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
      if (saved.theme) setTheme(saved.theme);
      if (saved.mode === 'light' || saved.mode === 'dark') setMode(saved.mode);
      if (typeof saved.accent === 'string' || saved.accent === null) setAccentValue(saved.accent);
      if (typeof saved.accentContrast === 'string' || saved.accentContrast === null) setAccentContrast(saved.accentContrast);
      if (saved.backdrop === 'theme' || saved.backdrop === 'photo' || saved.backdrop === 'grid' || saved.backdrop === 'dots') {
        setBackdrop(saved.backdrop);
      }
      if (saved.density === 'comfortable' || saved.density === 'compact') setDensity(saved.density);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, mode, accent, accentContrast, backdrop, density }));
    } catch {}
  }, [theme, mode, accent, accentContrast, backdrop, density]);

  return (
    <Ctx.Provider
      value={{ theme, mode, accent, accentContrast, backdrop, density, setTheme, setMode, setAccent, setBackdrop, setDensity }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const usePreviewTheme = () => useContext(Ctx);
