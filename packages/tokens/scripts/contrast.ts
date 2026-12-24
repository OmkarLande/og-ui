/**
 * WCAG 2.2 AA contrast check for every theme × mode, read from dist/themes.json.
 * Checks the defaults, then a few pages people might set with --og-light and --og-dark.
 * Run after `pnpm build`: `pnpm --filter @og-ui/tokens contrast`. Exits 1 on any failure.
 *
 * Understands the colour forms the themes use: #hex, var(--x, fallback), and
 * color-mix(in oklab, A p%, B). Badge colours are mixed the same way _badge.scss does.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ModeName, Theme } from '../src/contract.js';

type Rgba = [number, number, number, number]; // sRGB 0..1, alpha 0..1

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { themes } = JSON.parse(readFileSync(join(root, 'dist/themes.json'), 'utf8')) as { themes: Theme[] };

const toLin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function toOklab([r, g, b]: Rgba): [number, number, number] {
  const lr = toLin(r), lg = toLin(g), lb = toLin(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function fromOklab([L, a, b]: [number, number, number], alpha: number): Rgba {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const g = (c: number) => Math.min(1, Math.max(0, toGam(c)));
  return [
    g(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    g(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    g(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    alpha,
  ];
}

/** color-mix(in oklab, a p, b) with premultiplied alpha, as CSS specifies. */
function mix(a: Rgba, b: Rgba, p: number): Rgba {
  const alpha = a[3] * p + b[3] * (1 - p);
  if (alpha === 0) return [0, 0, 0, 0];
  const la = toOklab(a), lb = toOklab(b);
  const ch = (i: 0 | 1 | 2) => (la[i] * a[3] * p + lb[i] * b[3] * (1 - p)) / alpha;
  return fromOklab([ch(0), ch(1), ch(2)], alpha);
}

/** Paint a translucent colour over an opaque one. */
const over = (top: Rgba, under: Rgba): Rgba => {
  const ch = (i: 0 | 1 | 2) => top[i] * top[3] + under[i] * (1 - top[3]);
  return [ch(0), ch(1), ch(2), 1];
};

/** Split on top-level commas only. */
function args(s: string): string[] {
  const out: string[] = [];
  let depth = 0, cur = '';
  for (const ch of s) {
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; continue; }
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    cur += ch;
  }
  return [...out, cur.trim()];
}

/** Values for the user inputs a var() reads; its fallback is used when a name is missing. */
let inputs: Record<string, string> = {};

function parse(css: string): Rgba {
  const v = css.trim();
  if (v === 'transparent') return [0, 0, 0, 0];
  let m = /^#([0-9a-f]{3,8})$/i.exec(v);
  if (m) {
    let h = m[1]!;
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16) / 255;
    return [n(0), n(2), n(4), h.length === 8 ? n(6) : 1];
  }
  m = /^var\((.*)\)$/s.exec(v);
  if (m) {
    const [name = '', fallback = ''] = args(m[1]!);
    return parse(inputs[name] ?? fallback);
  }
  m = /^color-mix\((.*)\)$/s.exec(v);
  if (m) {
    const [, a = '', b = ''] = args(m[1]!);
    const pa = /^(.*?)\s+([\d.]+)%$/.exec(a);
    return pa ? mix(parse(pa[1]!), parse(b), +pa[2]! / 100) : mix(parse(a), parse(b), 0.5);
  }
  throw new Error(`Cannot parse colour: ${css}`);
}

const lum = (c: Rgba) => {
  return 0.2126 * toLin(c[0]) + 0.7152 * toLin(c[1]) + 0.0722 * toLin(c[2]);
};
export function ratio(fg: Rgba, bg: Rgba): number {
  const a = lum(over(fg, bg)), b = lum(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
const hex = (c: Rgba) => '#' + c.slice(0, 3).map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------------------

/** Custom page colours: --og-light should be light and --og-dark dark (docs/theme-contract.md). */
const PAGES = [
  {},
  { '--og-light': '#ffffff', '--og-dark': '#000000' },
  { '--og-light': '#f5f0e6', '--og-dark': '#1a1a2e' },
  { '--og-light': '#eef2f7', '--og-dark': '#24211e' },
];

type Row = { page: string; theme: string; mode: ModeName; pair: string; fg: string; bg: string; ratio: number; need: number };
const rows: Row[] = [];

for (const page of PAGES) for (const t of themes) {
  inputs = page;
  for (const mode of ['light', 'dark'] as const) {
    const { color: c, surface } = t.modes[mode];
    const bg = parse(c.bg);
    const check = (pair: string, fg: Rgba, back: Rgba, need = 4.5) => {
      const b = over(back, bg);
      rows.push({ page: inputs[`--og-${mode}`] ?? 'default', theme: t.name, mode, pair, fg: hex(over(fg, b)), bg: hex(b), ratio: ratio(fg, b), need });
    };

    check('text / bg', parse(c.text), bg);
    check('textMuted / bg', parse(c.textMuted), bg);
    check('accentContrast / accent', parse(c.accentContrast), parse(c.accent));
    check('focusRing / bg', parse(c.focusRing), bg, 3);
    // Accent used as text (links, selected icons), mixed as --og-color-accent-text in build.ts and
    // $accent-text in _mixins.scss do.
    const accentText = mix(parse(c.accent), parse(c.text), 0.55);
    check('accentText / bg', accentText, bg);
    for (const s of ['raised', 'inset', 'overlay'] as const) {
      const solid = parse(surface[s].bgSolid);
      check(`accentText / ${s}.bgSolid`, accentText, solid);
      // Selected rows and buttons: the accent tint components paint, 16% at most.
      check(`accentText / ${s} selected`, accentText, over(mix(parse(c.accent), [0, 0, 0, 0], 0.16), solid));
      check(`text / ${s}.bgSolid`, parse(c.text), solid);
      check(`textMuted / ${s}.bgSolid`, parse(c.textMuted), solid);
    }
    // Danger is used directly: error hints on the page, menu items on overlays, filled buttons.
    check('danger / bg', parse(c.danger), bg);
    check('danger / overlay.bgSolid', parse(c.danger), parse(surface.overlay.bgSolid));
    check('bg / danger (button)', bg, parse(c.danger));
    // Initials avatars, mixed as _avatar.scss does.
    c.palette.forEach((p, i) => {
      const col = parse(p);
      check(`avatar palette-${i + 1}`, mix(col, parse(c.text), 0.5), mix(col, parse(surface.raised.bgSolid), 0.22));
    });
    // Soft badges, mixed as _badge.scss does. --solid is only documented with --accent,
    // which the accentContrast / accent row covers.
    const badges: [string, string][] = [
      ...c.palette.map((p, i) => [`palette-${i + 1}`, p] as [string, string]),
      ['success', c.success], ['warning', c.warning], ['danger', c.danger],
    ];
    for (const [name, value] of badges) {
      const col = parse(value);
      check(`badge ${name}`, mix(col, parse(c.text), 0.5), mix(col, [0, 0, 0, 0], 0.14));
    }
  }
}

const fails = rows.filter((r) => r.ratio < r.need);
console.log(`Checked ${rows.length / PAGES.length} pairs across ${themes.length} themes × 2 modes, at the defaults and ${PAGES.length - 1} custom page colours.`);
if (fails.length) {
  console.log(`\n${fails.length} failures (WCAG 2.2 AA):\n`);
  console.table(
    fails.map((r) => ({
      page: r.page,
      theme: `${r.theme}/${r.mode}`,
      pair: r.pair,
      fg: r.fg,
      bg: r.bg,
      ratio: r.ratio.toFixed(2),
      need: r.need,
    })),
  );
  process.exit(1);
}
console.log('All pairs pass.');
