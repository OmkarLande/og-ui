/**
 * Compiles the theme files into platform outputs.
 *
 *   dist/themes.css           every theme, switch with data-og-theme / data-og-mode
 *   dist/themes/<name>.css    one theme on its own (for single-theme installs)
 *   dist/themes.json          resolved tokens for other generators (React Native, Flutter, Compose)
 *
 * Later: dist/native/og-theme.ts, og_theme.dart, OgTheme.kt from the same source.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTRACT_VERSION, SURFACES, type ModeTokens, type Theme } from '../src/contract.js';
import { themes } from '../src/themes/index.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

/** Validate a theme beyond what TypeScript can check. */
function validate(theme: Theme) {
  if (!/^[a-z][a-z0-9-]*$/.test(theme.name)) {
    throw new Error(`Theme name "${theme.name}" must be kebab-case`);
  }
  for (const [mode, tokens] of Object.entries(theme.modes)) {
    if (tokens.color.palette.length !== 6) {
      throw new Error(`${theme.name}/${mode}: palette needs exactly 6 colours`);
    }
    for (const s of SURFACES) {
      // Drop the brackets, inside out, so only the commas between layers are left.
      let shadow = tokens.surface[s].shadow;
      while (shadow.includes('(')) shadow = shadow.replace(/\([^()]*\)/g, '');
      const layers = shadow.split(',').length;
      if (layers > 2) {
        console.warn(`  ! ${theme.name}/${mode}/${s}: ${layers} shadow layers (budget is 2)`);
      }
      if (s !== 'overlay' && tokens.surface[s].backdrop !== 'none') {
        console.warn(`  ! ${theme.name}/${mode}/${s}: backdrop blur on a repeated surface hurts big pages`);
      }
    }
  }
}

function feelVars(t: Theme): string[] {
  const f = t.feel;
  return [
    `--og-radius-sm: ${f.radius.sm};`,
    `--og-radius-md: ${f.radius.md};`,
    `--og-radius-lg: ${f.radius.lg};`,
    `--og-radius-full: ${f.radius.full};`,
    `--og-radius-control: ${f.radius.control};`,
    `--og-border-width: ${f.borderWidth};`,
    `--og-font: ${f.fontFamily};`,
    `--og-font-display: ${f.fontFamilyDisplay};`,
    `--og-font-mono: ${f.fontFamilyMono};`,
    `--og-font-weight-strong: ${f.fontWeightStrong};`,
    `--og-tint-strength: ${f.tintStrength};`,
    `--og-press: ${f.pressTransform};`,
    `--og-hover: ${f.hoverTransform};`,
    `--og-duration: ${f.duration};`,
    `--og-easing: ${f.easing};`,
  ];
}

function modeVars(m: ModeTokens): string[] {
  const out: string[] = [];
  for (const [k, v] of Object.entries(m.color)) {
    if (k === 'palette') continue;
    out.push(`--og-color-${kebab(k)}: ${v};`);
  }
  m.color.palette.forEach((c, i) => out.push(`--og-palette-${i + 1}: ${c};`));
  out.push(`--og-effect-glow: ${m.effect.glow};`);
  for (const s of SURFACES) {
    for (const [k, v] of Object.entries(m.surface[s])) {
      out.push(`--og-surface-${s}-${kebab(k)}: ${v};`);
    }
  }
  return out;
}

const block = (selector: string, lines: string[], indent = '') =>
  `${indent}${selector}{${lines.join('')}}`;

/**
 * CSS for one theme.
 * data-og-mode="light" | "dark" forces a mode; absent (or "auto") follows the OS setting.
 */
function themeCss(t: Theme, opts: { isDefault: boolean; standalone: boolean }): string {
  const sel = `[data-og-theme="${t.name}"]`;
  const base = opts.standalone
    ? `:root, ${sel}`
    : opts.isDefault
      ? `:root:not([data-og-theme]), ${sel}`
      : sel;
  const forcedDark = opts.standalone
    ? `:root[data-og-mode="dark"], ${sel}[data-og-mode="dark"]`
    : opts.isDefault
      ? `:root:not([data-og-theme])[data-og-mode="dark"], ${sel}[data-og-mode="dark"]`
      : `${sel}[data-og-mode="dark"]`;
  const autoDark = opts.standalone
    ? `:root:not([data-og-mode="light"]), ${sel}:not([data-og-mode="light"])`
    : opts.isDefault
      ? `:root:not([data-og-theme]):not([data-og-mode="light"]), ${sel}:not([data-og-mode="light"])`
      : `${sel}:not([data-og-mode="light"])`;

  return [
    block(base, [...feelVars(t), ...modeVars(t.modes.light)]),
    `@media (prefers-color-scheme:dark){${block(autoDark, modeVars(t.modes.dark))}}`,
    block(forcedDark, modeVars(t.modes.dark)),
  ].join('');
}

/**
 * Indirection layer components actually read. It is declared on every themed element so
 * nested themes resolve their own values, and it lets the OS "reduce transparency" setting
 * swap glass for solid fills in one place.
 */
function derivedCss(): string {
  const scope = `:root, [data-og-theme]`;
  const normal: string[] = [];
  const reduced: string[] = [];
  for (const s of SURFACES) {
    normal.push(`--og-surface-${s}-fill: var(--og-surface-${s}-bg);`);
    normal.push(`--og-surface-${s}-filter: var(--og-surface-${s}-backdrop);`);
    reduced.push(`--og-surface-${s}-fill: var(--og-surface-${s}-bg-solid);`);
    reduced.push(`--og-surface-${s}-filter: none;`);
  }
  // The raw accent is only guaranteed under accentContrast; leaning it towards the text colour makes it readable.
  normal.push(`--og-color-accent-text: color-mix(in oklab, var(--og-color-accent) 55%, var(--og-color-text));`);
  normal.push(
    `--og-motion-hover: var(--og-hover);`,
    `--og-motion-press: var(--og-press);`,
    `--og-motion-duration: var(--og-duration);`,
  );
  const calm = [
    `--og-motion-hover: none;`,
    `--og-motion-press: none;`,
    `--og-motion-duration: 0.01ms;`,
  ];
  const comfortable = [
    `--og-control-h-sm: 2rem;`,
    `--og-control-h-md: 2.5rem;`,
    `--og-control-h-lg: 3rem;`,
    `--og-control-px: 1rem;`,
    `--og-card-pad: 1.25rem;`,
    `--og-gap: 1rem;`,
  ];
  const compact = [
    `--og-control-h-sm: 1.75rem;`,
    `--og-control-h-md: 2.125rem;`,
    `--og-control-h-lg: 2.5rem;`,
    `--og-control-px: 0.75rem;`,
    `--og-card-pad: 0.875rem;`,
    `--og-gap: 0.625rem;`,
  ];
  return [
    block(`:root,[data-og-density="comfortable"]`, comfortable),
    block(`[data-og-density="compact"]`, compact),
    block(scope, normal),
    `@media (prefers-reduced-transparency:reduce){${block(scope, reduced)}}`,
    `@media (prefers-reduced-motion:reduce){${block(scope, calm)}}`,
  ].join('');
}

const header = (what: string) =>
  `/*! OG UI tokens: ${what}. Theme contract v${CONTRACT_VERSION}. Generated from packages/tokens/src. Do not edit by hand. */\n\n`;

// ---------------------------------------------------------------------------

mkdirSync(join(dist, 'themes'), { recursive: true });

console.log(`Building ${themes.length} themes`);
themes.forEach(validate);

const all =
  header('all themes') +
  themes.map((t, i) => themeCss(t, { isDefault: i === 0, standalone: false })).join('\n') +
  '\n' +
  derivedCss();
writeFileSync(join(dist, 'themes.css'), all);

for (const t of themes) {
  const css = header(t.label) + themeCss(t, { isDefault: true, standalone: true }) + '\n' + derivedCss();
  writeFileSync(join(dist, 'themes', `${t.name}.css`), css);
  // Extra theme next to a default one: only [data-og-theme="<name>"], never :root.
  writeFileSync(
    join(dist, 'themes', `${t.name}.scoped.css`),
    header(`${t.label} (scoped)`) + themeCss(t, { isDefault: false, standalone: false }),
  );
}

writeFileSync(
  join(dist, 'themes.json'),
  JSON.stringify({
    $schema: `og-ui/theme-contract@${CONTRACT_VERSION}`,
    contractVersion: CONTRACT_VERSION,
    default: themes[0]?.name,
    themes,
  }),
);

console.log(`  ✓ dist/themes.css (${(all.length / 1024).toFixed(1)} KB)`);
console.log(`  ✓ dist/themes/*.css (${themes.map((t) => t.name).join(', ')})`);
console.log(`  ✓ dist/themes.json`);
