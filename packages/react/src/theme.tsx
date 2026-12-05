import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ogToast } from '@og-ui/core/og-ui.js';
import { useOgUI } from './util.js';

export type Mode = 'light' | 'dark' | 'auto';
export type Density = 'comfortable' | 'compact';

interface ThemeState {
  theme: string;
  mode: Mode;
  density: Density;
  setTheme: (theme: string) => void;
  setMode: (mode: Mode) => void;
  setDensity: (density: Density) => void;
}

const ThemeContext = createContext<ThemeState | null>(null);

export interface ThemeProviderProps {
  /** Built-in theme name (clean, glass, liquid-glass, neumorphism, clay, brutal, aurora) or your own. */
  theme?: string;
  mode?: Mode;
  density?: Density;
  children: ReactNode;
}

/**
 * Sets data-og-theme / data-og-mode / data-og-density on <html> and starts og-ui.js.
 * To avoid a flash on first load, put the same attributes on <html> in your layout too:
 * the provider then only changes them when you call setTheme / setMode / setDensity.
 */
export function ThemeProvider({ theme = 'clean', mode = 'auto', density = 'comfortable', children }: ThemeProviderProps) {
  useOgUI();
  const [t, setTheme] = useState(theme);
  const [m, setMode] = useState(mode);
  const [d, setDensity] = useState(density);

  // Follow prop changes.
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

/** Current theme, mode and density, with setters. Must be inside <ThemeProvider>. */
export function useTheme(): ThemeState {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}

/** Returns ogToast: toast('Saved', { variant: 'success', description: '…' }). Returns a dismiss function. */
export function useToast() {
  useOgUI();
  return ogToast;
}
