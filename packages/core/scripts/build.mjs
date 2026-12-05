// Compiles the SCSS into:
//   dist/og-ui.css / og-ui.min.css      everything
//   dist/base.css                        optional page styles
//   dist/components/<name>.css           one component, for single-component installs
// Every output needs only @og-ui/tokens' CSS alongside it.
import * as sass from 'sass';
import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');
mkdirSync(join(dist, 'components'), { recursive: true });

const banner = (what) => `/*! OG UI ${what} | MIT | https://ui.ogom.in */\n`;
const compile = (file, style = 'expanded') =>
  sass.compile(file, { style, loadPaths: [src] }).css;
const kb = (s) => `${(Buffer.byteLength(s) / 1024).toFixed(1)} KB`;

const full = banner('core') + compile(join(src, 'og-ui.scss'));
const min = banner('core') + compile(join(src, 'og-ui.scss'), 'compressed');
writeFileSync(join(dist, 'og-ui.css'), full);
writeFileSync(join(dist, 'og-ui.min.css'), min);
writeFileSync(join(dist, 'base.css'), banner('base') + compile(join(src, 'base.scss')));
console.log(`  ✓ dist/og-ui.css (${kb(full)}, min ${kb(min)})`);

const components = readdirSync(join(src, 'components'))
  .filter((f) => f.startsWith('_') && f.endsWith('.scss'))
  .map((f) => f.slice(1, -5));

for (const name of components) {
  // Each component compiles on its own so it can be downloaded alone.
  const css = sass.compileString(`@use 'components/${name}';`, { loadPaths: [src] }).css;
  writeFileSync(join(dist, 'components', `${name}.css`), banner(name) + css + '\n');
}
console.log(`  ✓ dist/components/*.css (${components.join(', ')})`);

copyFileSync(join(src, 'js', 'og-ui.js'), join(dist, 'og-ui.js'));
copyFileSync(join(src, 'js', 'og-ui.d.ts'), join(dist, 'og-ui.d.ts'));
console.log('  ✓ dist/og-ui.js (behaviours)');
