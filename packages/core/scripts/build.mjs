// Compiles the SCSS into:
//   dist/og-ui.css / og-ui.min.css      everything (compressed)
//   dist/base.css                        optional page styles (compressed)
//   dist/components/<name>.css           one component, for single-component installs (compressed)
//   dist/og-ui.js                        minified progressive enhancement script
import * as sass from 'sass';
import { transformSync } from 'esbuild';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');
mkdirSync(join(dist, 'components'), { recursive: true });

const banner = (what) => `/*! OG UI ${what} | MIT | https://ui.ogom.in */\n`;
// No charset: Sass would add a BOM, and after the banner it breaks the first selector.
const sassOptions = { style: 'compressed', charset: false, loadPaths: [src] };
// Sass turns escapes like '\2003' into raw characters; turn them back so any page charset works.
const ascii = (css) => css.replace(/[^\x00-\x7f]/gu, (c) => `\\${c.codePointAt(0).toString(16)} `);
const compile = (file) => ascii(sass.compile(file, sassOptions).css);
const kb = (s) => `${(Buffer.byteLength(s) / 1024).toFixed(1)} KB`;

const min = banner('core') + compile(join(src, 'og-ui.scss'));
writeFileSync(join(dist, 'og-ui.css'), min);
writeFileSync(join(dist, 'og-ui.min.css'), min);
writeFileSync(join(dist, 'base.css'), banner('base') + compile(join(src, 'base.scss')));
console.log(`  ✓ dist/og-ui.css (${kb(min)})`);

const components = readdirSync(join(src, 'components'))
  .filter((f) => f.startsWith('_') && f.endsWith('.scss'))
  .map((f) => f.slice(1, -5));

for (const name of components) {
  // Each component compiles on its own so it can be downloaded alone.
  const css = ascii(sass.compileString(`@use 'components/${name}';`, sassOptions).css);
  writeFileSync(join(dist, 'components', `${name}.css`), banner(name) + css + '\n');
}
console.log(`  ✓ dist/components/*.css (${components.join(', ')})`);

const jsSrc = readFileSync(join(src, 'js', 'og-ui.js'), 'utf8');
const { code: jsMin } = transformSync(jsSrc, {
  loader: 'js',
  format: 'esm',
  target: 'es2022',
  minify: true,
  banner: '/*! OG UI behaviours | MIT | https://ui.ogom.in */',
});
writeFileSync(join(dist, 'og-ui.js'), jsMin);
copyFileSync(join(src, 'js', 'og-ui.d.ts'), join(dist, 'og-ui.d.ts'));
console.log(`  ✓ dist/og-ui.js (${kb(jsMin)})`);
