'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useOgUI } from '../util.js';

export type Mode = 'light' | 'dark' | 'auto';
export type Density = 'comfortable' | 'compact';

interface OgThemeState {
  theme: string;
  mode: Mode;
  density: Density;
  setTheme: (theme: string) => void;
  setMode: (mode: Mode) => void;
  setDensity: (density: Density) => void;
}

const ThemeContext = createContext<OgThemeState | null>(null);

export interface OgThemeProviderProps {
  /** Built-in theme name (clean, glass, liquid-glass, neumorphism, clay, brutal, aurora) or your own. */
  theme?: string;
  mode?: Mode;
  density?: Density;
  children: ReactNode;
}

export type ThemeProviderProps = OgThemeProviderProps;

/**
 * Sets data-og-theme / data-og-mode / data-og-density on <html> and starts og-ui.js.
 * To avoid a flash on first load, put the same attributes on <html> in your layout too:
 * the provider then only changes them when you call setTheme / setMode / setDensity.
 */
export function OgThemeProvider({ theme = 'clean', mode = 'auto', density = 'comfortable', children }: OgThemeProviderProps) {
  useOgUI();
  const [t, setTheme] = useState(theme);
  const [m, setMode] = useState(mode);
  const [d, setDensity] = useState(density);

  useEffect(() => setTheme(theme), [theme]);
  useEffect(() => setMode(mode), [mode]);
  useEffect(() => setDensity(density), [density]);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-og-theme', t);
    if (m === 'auto') html.removeAttribute('data-og-mode');
    else html.setAttribute('data-og-mode', m);
    html.setAttribute('data-og-density', d);
  }, [t, m, d]);

  const value = useMemo(() => ({ theme: t, mode: m, density: d, setTheme, setMode, setDensity }), [t, m, d]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Current theme, mode and density, with setters. Must be inside <OgThemeProvider>. */
export function useOgTheme(): OgThemeState {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useOgTheme must be used inside <OgThemeProvider>');
  return ctx;
}

export const ThemeProvider = OgThemeProvider;
export const useTheme = useOgTheme;
