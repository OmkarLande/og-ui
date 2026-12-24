'use client';

import { themes } from '@og-ui/tokens';
import { ThemeBar } from './theme-bar';
import { usePreviewTheme } from './theme-context';

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
const isColour = (v: string) => /^(#|rgb|hsl|color-mix|var\(--og-(accent|light|dark))/.test(v.trim());

/** Every CSS variable of the picked theme and mode, with a swatch for colours. */
export function TokenTable() {
  const { theme, mode, light, dark } = usePreviewTheme();
  const t = themes.find((x) => x.name === theme) ?? themes[0]!;
  const m = t.modes[mode];
  const rows: [string, string][] = [
    ...Object.entries(m.color)
      .filter(([k]) => k !== 'palette')
      .map(([k, v]) => [`--og-color-${kebab(k)}`, String(v)] as [string, string]),
    ...m.color.palette.map((v, i) => [`--og-palette-${i + 1}`, v] as [string, string]),
    ['--og-effect-glow', m.effect.glow],
    ...(['raised', 'inset', 'overlay'] as const).flatMap((s) =>
      Object.entries(m.surface[s]).map(([k, v]) => [`--og-surface-${s}-${kebab(k)}`, v] as [string, string]),
    ),
    ...Object.entries(t.feel.radius).map(([k, v]) => [`--og-radius-${k}`, v] as [string, string]),
    ['--og-border-width', t.feel.borderWidth],
    ['--og-font', t.feel.fontFamily],
    ['--og-font-display', t.feel.fontFamilyDisplay],
    ['--og-font-mono', t.feel.fontFamilyMono],
    ['--og-font-weight-strong', t.feel.fontWeightStrong],
    ['--og-tint-strength', t.feel.tintStrength],
    ['--og-press', t.feel.pressTransform],
    ['--og-hover', t.feel.hoverTransform],
    ['--og-duration', t.feel.duration],
    ['--og-easing', t.feel.easing],
  ];
  return (
    <>
      <div className="d-sticky">
        <ThemeBar compact />
      </div>
      <div
        className="d-tokens"
        style={{ ['--og-light' as string]: light ?? undefined, ['--og-dark' as string]: dark ?? undefined }}
      >
        <table>
          <thead>
            <tr>
              <th>Variable</th>
              <th>{`${t.label}, ${mode}`}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, value]) => (
              <tr key={name}>
                <td>
                  <code>{name}</code>
                </td>
                <td>
                  {isColour(value) && (
                    // Themed per swatch, so the table keeps the docs' own styling.
                    <span
                      className="d-swatch"
                      data-og-theme={t.name}
                      data-og-mode={mode}
                      style={{ background: `var(${name})` }}
                      aria-hidden="true"
                    />
                  )}
                  <code>{value}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
