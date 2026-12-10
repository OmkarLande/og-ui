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
const reactComponents = join(reactSrc, 'components');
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

// React: each component ships its own individual `og-<slug>.tsx` file plus only the shared helpers it imports.
const normalizeReactImports = (code) =>
  code
    .replace(/from '\.\.\/util\.js'/g, "from './util.js'")
    .replace(/from '\.\.\/field\.js'/g, "from './field.js'");

const utilCode = read(reactSrc, 'util.ts');
const fieldCode = normalizeReactImports(read(reactSrc, 'field.tsx'));
const utilFile = file('components/og/util.ts', utilCode, 'components/og/util.ts');
const fieldFile = file('components/og/field.tsx', fieldCode, 'components/og/field.tsx');

// Map filename slug -> [registry item name, CSS component it needs] when they differ.
const special = {
  menu: ['menu', 'popover'],
  theme: ['theme-provider', 'og-ui'],
};

const reactFiles = readdirSync(reactComponents)
  .filter((f) => f.startsWith('og-') && f.endsWith('.tsx'))
  .sort();

for (const filename of reactFiles) {
  const slug = filename.slice(3, -4); // "og-button.tsx" -> "button"
  const [name, css] = special[slug] ?? (cssNames.includes(slug) ? [slug, slug] : []);
  if (!name) continue;

  // Alias so `ogui add menu` / `shadcn add …/menu.json` finds the CSS it lives in.
  if (name !== css && css !== 'og-ui' && !cssNames.includes(name)) {
    item(name, {
      type: 'registry:component',
      title: name,
      description: `Alias: ${name} is styled by ${css}.`,
      registryDependencies: [url(css)],
      files: [],
    });
  }

  const rawCode = read(reactComponents, filename);
  const code = normalizeReactImports(rawCode);
  const files = [file(`components/og/${filename}`, code, `components/og/${filename}`), utilFile];
  if (rawCode.includes('../field.js')) files.push(fieldFile);

  // Include any local sibling component imports (e.g. og-stat -> og-ticker, og-command -> og-kbd, og-bento -> og-card).
  for (const m of code.matchAll(/from '\.\/(og-[a-z-]+)\.js'/g)) {
    const depFilename = `${m[1]}.tsx`;
    const depCode = normalizeReactImports(read(reactComponents, depFilename));
    files.push(file(`components/og/${depFilename}`, depCode, `components/og/${depFilename}`));
  }

  item(`${name}-react`, {
    type: 'registry:component',
    title: `${name} (React)`,
    description: `React component from @og-ui/react (${filename}), copied into your project.`,
    dependencies: ['@og-ui/core'],
    registryDependencies: [url(css === 'og-ui' ? 'og-ui' : name)],
    files,
  });
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const i of items) writeFileSync(join(out, `${i.name}.json`), JSON.stringify(i));
writeFileSync(
  join(out, 'index.json'),
  JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'og-ui',
    homepage: 'https://ui.ogom.in',
    // Lean index: no file contents, and only the group from meta.
    items: items.map(({ $schema, files, meta, ...rest }) => ({
      ...rest,
      ...(meta?.group && { meta: { group: meta.group } }),
      files: files.map(({ content, ...f }) => f),
    })),
  }),
);
console.log(`  ✓ registry/ (${items.length} items: ${items.map((i) => i.name).join(', ')})`);
