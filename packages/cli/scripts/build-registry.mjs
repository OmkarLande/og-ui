// Builds the component registry from packages/core, packages/tokens and packages/react.
//   registry/index.json      every item, without file contents (shadcn registry.json format)
//   registry/<name>.json     one item with its files inlined (shadcn registry-item.json format)
// Host the folder at REGISTRY_URL and `npx shadcn add <REGISTRY_URL>/<name>.json` works too.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REGISTRY_URL = process.env.OGUI_REGISTRY_URL ?? 'https://ui.ogom.in/r';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgs = join(root, '..');
const core = join(pkgs, 'core', 'dist');
const tokens = join(pkgs, 'tokens', 'dist');
const reactSrc = join(pkgs, 'react', 'src');
const out = join(root, 'registry');

// The docs site's component content (markup variants, keyboard notes, React usage) goes into
// each item's `meta`, so the CLI, the MCP server and the docs share one source.
// Node strips the types from this .ts file on import.
const { components: docs } = await import(pathToFileURL(join(pkgs, '..', 'apps', 'docs', 'lib', 'components.ts')).href);
const docFor = (slug) => docs.find((d) => d.slug === slug);

const read = (...p) => readFileSync(join(...p), 'utf8');
const url = (name) => `${REGISTRY_URL}/${name}.json`;
const file = (path, content, target) => ({ path, type: 'registry:file', target, content });

const items = [];
const item = (name, rest) => items.push({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', name, ...rest });

// Base: the default theme on :root plus page styles. `ogui init` installs this.
item('og-ui', {
  type: 'registry:style',
  title: 'OG UI base',
  description: 'Default theme (clean) on :root, density and motion variables, and page styles.',
  files: [
    file('og-ui/theme.css', read(tokens, 'themes', 'clean.css'), 'og-ui/theme.css'),
    file('og-ui/base.css', read(core, 'base.css'), 'og-ui/base.css'),
  ],
});

// Themes: scoped, so several can sit next to the default. Switch with data-og-theme on <html>.
const { themes } = JSON.parse(read(tokens, 'themes.json'));
const kebab = (s) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
/** The CSS variables a theme sets in one mode, as tokens/scripts/build.ts names them. */
function tokenVars(t, mode) {
  const m = t.modes[mode];
  const vars = {};
  for (const [k, v] of Object.entries(m.color)) if (k !== 'palette') vars[`--og-color-${kebab(k)}`] = v;
  m.color.palette.forEach((c, i) => (vars[`--og-palette-${i + 1}`] = c));
  vars['--og-effect-glow'] = m.effect.glow;
  for (const s of ['raised', 'inset', 'overlay'])
    for (const [k, v] of Object.entries(m.surface[s])) vars[`--og-surface-${s}-${kebab(k)}`] = v;
  for (const [k, v] of Object.entries(t.feel.radius)) vars[`--og-radius-${k}`] = v;
  Object.assign(vars, {
    '--og-border-width': t.feel.borderWidth,
    '--og-font': t.feel.fontFamily,
    '--og-font-display': t.feel.fontFamilyDisplay,
    '--og-font-mono': t.feel.fontFamilyMono,
    '--og-font-weight-strong': t.feel.fontWeightStrong,
    '--og-tint-strength': t.feel.tintStrength,
    '--og-press': t.feel.pressTransform,
    '--og-hover': t.feel.hoverTransform,
    '--og-duration': t.feel.duration,
    '--og-easing': t.feel.easing,
  });
  return vars;
}

for (const t of themes) {
  item(`theme-${t.name}`, {
    type: 'registry:style',
    title: t.label,
    description: `${t.description} Use with data-og-theme="${t.name}".`,
    meta: { theme: t.name, tokens: { light: tokenVars(t, 'light'), dark: tokenVars(t, 'dark') } },
    registryDependencies: [url('og-ui')],
    files: [file(`og-ui/themes/${t.name}.css`, read(tokens, 'themes', `${t.name}.scoped.css`), `og-ui/themes/${t.name}.css`)],
  });
}

// Components: compiled CSS, which needs only the theme variables.
const cssNames = readdirSync(join(core, 'components'))
  .filter((f) => f.endsWith('.css'))
  .map((f) => f.slice(0, -4));
for (const name of cssNames) {
  const code = read(core, 'components', `${name}.css`);
  const doc = docFor(name);
  item(name, {
    type: 'registry:component',
    title: doc?.title ?? name,
    description: doc?.summary ?? `OG UI ${name} styles.`,
    meta: {
      classes: [...new Set([...code.matchAll(/\.(og-[a-z0-9_-]+)/g)].map((m) => m[1]))],
      ...(doc && {
        group: doc.group,
        markup: doc.variants.map((v) => ({ label: v.label, html: v.html.replaceAll('{id}', name) })),
        react: doc.react,
        keyboard: doc.keyboard,
        notes: doc.notes ?? [],
      }),
    },
    registryDependencies: [url('og-ui')],
    files: [file(`og-ui/components/${name}.css`, read(core, 'components', `${name}.css`), `og-ui/components/${name}.css`)],
  });
}

// React: each component ships the source file it lives in plus the shared helpers.
// React export (lowercased) -> [item name, CSS component it needs] when they differ.
const special = { hoverlist: ['hover-list', 'hover-list'], linkpreview: ['link-preview', 'link-preview'], menu: ['menu', 'popover'], usetoast: ['toast', 'toast'], themeprovider: ['theme-provider', 'og-ui'] };
// og-ui.js types come with @og-ui/core, so only the helper file is shared.
const shared = ['util.ts'].map((f) => file(`components/og/${f}`, read(reactSrc, f), `components/og/${f}`));
for (const src of ['components.tsx', 'overlays.tsx', 'navigation.tsx', 'theme.tsx', 'site.tsx']) {
  const code = read(reactSrc, src);
  const exported = [...code.matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1].toLowerCase());
  for (const exp of exported) {
    const [name, css] = special[exp] ?? (cssNames.includes(exp) ? [exp, exp] : []);
    if (!name) continue; // helpers like MenuItem, AccordionItem, useTheme ship inside their file
    // An alias so `ogui add menu` / `shadcn add …/menu.json` find the CSS it lives in.
    if (name !== css && css !== 'og-ui' && !cssNames.includes(name)) {
      item(name, {
        type: 'registry:component',
        title: name,
        description: `Alias: ${name} is styled by ${css}.`,
        registryDependencies: [url(css)],
        files: [],
      });
    }
    item(`${name}-react`, {
      type: 'registry:component',
      title: `${name} (React)`,
      description: `React component(s) from @og-ui/react's ${src}, copied into your project.`,
      dependencies: ['@og-ui/core'],
      registryDependencies: [url(css === 'og-ui' ? 'og-ui' : name)],
      files: [file(`components/og/${src}`, code, `components/og/${src}`), ...shared],
    });
  }
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const i of items) writeFileSync(join(out, `${i.name}.json`), JSON.stringify(i, null, 2) + '\n');
writeFileSync(
  join(out, 'index.json'),
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry.json',
      name: 'og-ui',
      homepage: 'https://ui.ogom.in',
      // Lean index: no file contents, and only the group from meta.
      items: items.map(({ $schema, files, meta, ...rest }) => ({
        ...rest,
        ...(meta?.group && { meta: { group: meta.group } }),
        files: files.map(({ content, ...f }) => f),
      })),
    },
    null,
    2,
  ) + '\n',
);
console.log(`  ✓ registry/ (${items.length} items: ${items.map((i) => i.name).join(', ')})`);
