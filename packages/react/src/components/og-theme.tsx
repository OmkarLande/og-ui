'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useOgUI } from '../util.js';

export type Mode = 'light' | 'dark' | 'auto';
export type Density = 'comfortable' | 'compact';

interface OgThemeState {
  theme: string;
  mode: Mode;
  density: Density;
  /** Page colour in light mode (`--og-light`); undefined uses the theme's own. */
  lightColor: string | undefined;
  /** Page colour in dark mode (`--og-dark`); undefined uses the theme's own. */
  darkColor: string | undefined;
  setTheme: (theme: string) => void;
  setMode: (mode: Mode) => void;
  setDensity: (density: Density) => void;
  setLightColor: (color?: string) => void;
  setDarkColor: (color?: string) => void;
}

const ThemeContext = createContext<OgThemeState | null>(null);

export interface OgThemeProviderProps {
  /** Built-in theme name (clean, glass, liquid-glass, neumorphism, clay, brutal, aurora) or your own. */
  theme?: string;
  mode?: Mode;
  density?: Density;
  /** Page colour in light mode, any light CSS colour. Sets `--og-light`. */
  lightColor?: string;
  /** Page colour in dark mode, any dark CSS colour. Sets `--og-dark`. */
  darkColor?: string;
  children: ReactNode;
}

export type ThemeProviderProps = OgThemeProviderProps;

/** Sets an inline CSS variable on <html> while it has a value. */
function useRootVar(name: string, value?: string) {
  useEffect(() => {
    if (!value) return;
    const { style } = document.documentElement;
    style.setProperty(name, value);
    return () => void style.removeProperty(name);
  }, [name, value]);
}

/**
 * Sets data-og-theme / data-og-mode / data-og-density (and --og-light / --og-dark) on <html> and starts og-ui.js.
 * To avoid a flash on first load, put the same attributes on <html> in your layout too:
 * the provider then only changes them when you call a setter from useOgTheme().
 */
export function OgThemeProvider({
  theme = 'clean',
  mode = 'auto',
  density = 'comfortable',
  lightColor,
  darkColor,
  children,
}: OgThemeProviderProps) {
  useOgUI();
  const [t, setTheme] = useState(theme);
  const [m, setMode] = useState(mode);
  const [d, setDensity] = useState(density);
  const [light, setLightColor] = useState(lightColor);
  const [dark, setDarkColor] = useState(darkColor);

  useEffect(() => setTheme(theme), [theme]);
  useEffect(() => setMode(mode), [mode]);
  useEffect(() => setDensity(density), [density]);
  useEffect(() => setLightColor(lightColor), [lightColor]);
  useEffect(() => setDarkColor(darkColor), [darkColor]);

  useRootVar('--og-light', light);
  useRootVar('--og-dark', dark);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-og-theme', t);
    if (m === 'auto') html.removeAttribute('data-og-mode');
    else html.setAttribute('data-og-mode', m);
    html.setAttribute('data-og-density', d);
  }, [t, m, d]);

  const value = useMemo(
    () => ({ theme: t, mode: m, density: d, lightColor: light, darkColor: dark, setTheme, setMode, setDensity, setLightColor, setDarkColor }),
    [t, m, d, light, dark],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Current theme, mode, density and page colours, with setters. Must be inside <OgThemeProvider>. */
export function useOgTheme(): OgThemeState {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useOgTheme must be used inside <OgThemeProvider>');
  return ctx;
}

export const ThemeProvider = OgThemeProvider;
export const useTheme = useOgTheme;
