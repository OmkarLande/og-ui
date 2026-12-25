'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { ThemeSummary } from '../lib/theme-list';
import { usePreviewMode, type Mode } from './site-mode';

export type { Mode };
export type Backdrop = 'theme' | 'photo' | 'grid' | 'dots';
export type Density = 'comfortable' | 'compact';

export const MONO_ACCENT = 'mono';
const STORAGE_KEY = 'og-docs-v4';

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
  themes: ThemeSummary[];
  theme: string;
  mode: Mode;
  accent: string | null;
  accentContrast: string | null;
  backdrop: Backdrop;
  density: Density;
  /** Custom page colours (--og-light, --og-dark); null uses the theme's own. */
  light: string | null;
  dark: string | null;
  setTheme: (t: string) => void;
  setMode: (m: Mode) => void;
  setAccent: (color: string | null, contrast?: string | null) => void;
  setBackdrop: (b: Backdrop) => void;
  setDensity: (d: Density) => void;
  setLight: (c: string | null) => void;
  setDark: (c: string | null) => void;
}

const Ctx = createContext<PreviewTheme>({
  themes: [],
  theme: 'clean',
  mode: 'light',
  accent: MONO_ACCENT,
  accentContrast: null,
  backdrop: 'theme',
  density: 'comfortable',
  light: null,
  dark: null,
  setTheme: () => {},
  setMode: () => {},
  setAccent: () => {},
  setBackdrop: () => {},
  setDensity: () => {},
  setLight: () => {},
  setDark: () => {},
});

/** The theme, mode, accent, page colours, backdrop and density every preview frame on the site shows, remembered per browser. */
export function PreviewThemeProvider({ themes, children }: { themes: ThemeSummary[]; children: ReactNode }) {
  const [theme, setTheme] = useState('clean');
  const { mode, setMode, pick, setPick } = usePreviewMode();
  const [accent, setAccentValue] = useState<string | null>(MONO_ACCENT);
  const [accentContrast, setAccentContrast] = useState<string | null>(null);
  const [backdrop, setBackdrop] = useState<Backdrop>('theme');
  const [density, setDensity] = useState<Density>('comfortable');
  const [light, setLight] = useState<string | null>(null);
  const [dark, setDark] = useState<string | null>(null);

  const setAccent = (color: string | null, contrast: string | null = null) => {
    setAccentValue(color);
    setAccentContrast(color && color !== MONO_ACCENT ? (contrast ?? '#ffffff') : null);
  };

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
      if (saved.theme) setTheme(saved.theme);
      if (saved.pick?.mode === 'light' || saved.pick?.mode === 'dark') setPick(saved.pick);
      if (typeof saved.accent === 'string' || saved.accent === null) setAccentValue(saved.accent);
      if (typeof saved.accentContrast === 'string' || saved.accentContrast === null) setAccentContrast(saved.accentContrast);
      if (saved.backdrop === 'theme' || saved.backdrop === 'photo' || saved.backdrop === 'grid' || saved.backdrop === 'dots') {
        setBackdrop(saved.backdrop);
      }
      if (saved.density === 'comfortable' || saved.density === 'compact') setDensity(saved.density);
      if (typeof saved.light === 'string') setLight(saved.light);
      if (typeof saved.dark === 'string') setDark(saved.dark);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, pick, accent, accentContrast, backdrop, density, light, dark }));
    } catch {}
  }, [theme, pick, accent, accentContrast, backdrop, density, light, dark]);

  return (
    <Ctx.Provider
      value={{
        themes,
        theme,
        mode,
        accent,
        accentContrast,
        backdrop,
        density,
        light,
        dark,
        setTheme,
        setMode,
        setAccent,
        setBackdrop,
        setDensity,
        setLight,
        setDark,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const usePreviewTheme = () => useContext(Ctx);
