'use client';

import { themes } from '@og-ui/tokens';
import { MONO_ACCENT, usePreviewTheme, type Backdrop } from './theme-context';

const ACCENTS: { label: string; color: string | null; contrast: string | null; swatchBg?: string }[] = [
  { label: 'Theme', color: null, contrast: null },
  {
    label: 'Mono',
    color: MONO_ACCENT,
    contrast: null,
    swatchBg: 'linear-gradient(135deg, #fafafa 50%, #27272a 50%)',
  },
  { label: 'Copper', color: '#ea580c', contrast: '#ffffff' },
  { label: 'Emerald', color: '#047857', contrast: '#ffffff' },
  { label: 'Sky', color: '#0369a1', contrast: '#ffffff' },
  { label: 'Amber', color: '#b45309', contrast: '#ffffff' },
  { label: 'Rose', color: '#e11d48', contrast: '#ffffff' },
];

const BACKDROPS: { value: Backdrop; label: string }[] = [
  { value: 'theme', label: 'Theme' },
  { value: 'photo', label: 'Photo' },
  { value: 'grid', label: 'Grid' },
  { value: 'dots', label: 'Dots' },
];

/** Theme pills, light/dark switch, accent swatches, page colours, backdrop and density controls. */
export function ThemeBar({ compact }: { compact?: boolean }) {
  const { theme, mode, accent, backdrop, density, light, dark, setTheme, setMode, setAccent, setBackdrop, setDensity, setLight, setDark } =
    usePreviewTheme();
  const { modes } = themes.find((t) => t.name === theme) ?? themes[0]!;
  // color.bg is "var(--og-light, #f2f0ef)": the picker starts from the theme's own colour.
  const own = (m: 'light' | 'dark') => modes[m].color.bg.match(/#[0-9a-f]{6}/i)?.[0] ?? '#808080';

  return (
    <div className={compact ? 'd-themebar d-themebar--compact' : 'd-themebar'}>
      <div className="d-themebar__row">
        <div className="d-pills" role="group" aria-label="Preview theme">
          {themes.map((t) => (
            <button
              key={t.name}
              type="button"
              className="d-pill"
              aria-pressed={t.name === theme}
              onClick={() => setTheme(t.name)}
            >
              {t.label.split(' / ')[0]}
            </button>
          ))}
        </div>
        <div className="d-pills" role="group" aria-label="Preview mode">
          {(['light', 'dark'] as const).map((m) => (
            <button key={m} type="button" className="d-pill" aria-pressed={m === mode} onClick={() => setMode(m)}>
              {m === 'light' ? 'Light' : 'Dark'}
            </button>
          ))}
        </div>
      </div>

      <div className="d-themebar__controls">
        <div className="d-themebar__group" role="group" aria-label="Accent colour">
          <span className="d-themebar__label">Accent</span>
          <div className="d-swatches">
            {ACCENTS.map((item) => {
              const active = accent === item.color;
              const style = item.swatchBg
                ? { backgroundImage: item.swatchBg }
                : item.color
                  ? { backgroundColor: item.color }
                  : undefined;
              return (
                <button
                  key={item.label}
                  type="button"
                  className={item.color ? 'd-accent-dot' : 'd-pill d-pill--xs'}
                  aria-label={`Accent: ${item.label}`}
                  title={item.label}
                  aria-pressed={active}
                  style={style}
                  onClick={() => setAccent(item.color, item.contrast)}
                >
                  {!item.color && item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="d-themebar__group" role="group" aria-label="Page colour">
          <span className="d-themebar__label">Page</span>
          {([['light', 'Light', light, setLight], ['dark', 'Dark', dark, setDark]] as const).map(([m, label, value, set]) => (
            <label key={m} className="d-pill d-pill--xs d-page-colour">
              <input
                type="color"
                aria-label={`${label} page colour`}
                value={value ?? own(m)}
                onChange={(e) => {
                  set(e.target.value);
                  setMode(m); // show the mode being edited
                }}
              />
              {label}
            </label>
          ))}
          <button
            type="button"
            className="d-pill d-pill--xs"
            aria-label="Reset page colours"
            onClick={() => {
              setLight(null);
              setDark(null);
            }}
          >
            Reset
          </button>
        </div>

        <div className="d-themebar__group" role="group" aria-label="Preview backdrop">
          <span className="d-themebar__label">Backdrop</span>
          <div className="d-pills">
            {BACKDROPS.map((b) => (
              <button
                key={b.value}
                type="button"
                className="d-pill d-pill--xs"
                aria-pressed={backdrop === b.value}
                onClick={() => setBackdrop(b.value)}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="d-themebar__group" role="group" aria-label="Preview density">
          <span className="d-themebar__label">Density</span>
          <div className="d-pills">
            <button
              type="button"
              className="d-pill d-pill--xs"
              aria-pressed={density === 'comfortable'}
              onClick={() => setDensity('comfortable')}
            >
              Comfy
            </button>
            <button
              type="button"
              className="d-pill d-pill--xs"
              aria-pressed={density === 'compact'}
              onClick={() => setDensity('compact')}
            >
              Compact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
