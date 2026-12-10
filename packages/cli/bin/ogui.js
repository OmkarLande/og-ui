#!/usr/bin/env node
// ogui: copy OG UI themes and components into a project, shadcn-style.
// Reads the registry bundled with this package (built from packages/core, tokens and react).
// The same JSON hosted at https://ui.ogom.in/r/<name>.json also works with `npx shadcn add`.
import { createInstaller, loadItem, readIndex } from '../lib/registry.js';

const [, , command, ...rest] = process.argv;

const valueFlags = ['--dir', '--react-dir', '--theme'];
const flags = new Set(rest.filter((a) => a.startsWith('--') && !valueFlags.includes(a)));
const valueOf = (name, fallback) => {
  const i = rest.indexOf(name);
  return i >= 0 && rest[i + 1] ? rest[i + 1] : fallback;
};
const valueArgs = new Set(valueFlags.map((n) => valueOf(n)).filter(Boolean));
const names = rest.filter((a) => !a.startsWith('--') && !valueArgs.has(a));

const installer = createInstaller({
  cssDir: valueOf('--dir', 'og-ui'),
  reactDir: valueOf('--react-dir', 'components/og'),
  overwrite: flags.has('--overwrite'),
  log: console.log,
});
const { install } = installer;

function help() {
  console.log(`ogui: OG UI command line (https://ui.ogom.in)

Usage
  ogui init [--theme <name>]          Write the default theme, base styles and og-ui/index.css
  ogui add <component...> [--react]   Copy component CSS (and React source with --react)
  ogui add --all [--react]            Copy every component
  ogui theme <name>                   Add a theme; switch with data-og-theme="<name>" on <html>
  ogui list                           List components and themes

Options
  --dir <path>         Where CSS goes (default og-ui)
  --react-dir <path>   Where React files go (default components/og)
  --overwrite          Replace files you have changed

Then import og-ui/index.css once in your app.`);
}

function finish() {
  installer.writeIndex();
  if (installer.npmDeps.size) console.log(`\nThe React files need: npm i ${[...installer.npmDeps].join(' ')}`);
}

const isComponent = (i) => i.type === 'registry:component' && !i.name.endsWith('-react');
const isTheme = (i) => i.name.startsWith('theme-') && !i.name.endsWith('-react');

switch (command) {
  case 'init': {
    install('og-ui');
    const theme = valueOf('--theme');
    if (theme && theme !== 'clean') {
      if (!install(`theme-${theme}`)) process.exit(1);
      console.log(`\nSet <html data-og-theme="${theme}"> to use it.`);
    }
    finish();
    console.log('\nImport og-ui/index.css once, e.g. in your root layout or main.js.');
    break;
  }
  case 'add': {
    const wanted = flags.has('--all') ? readIndex().filter(isComponent).map((i) => i.name) : names;
    if (!wanted.length) {
      console.error('Name at least one component, e.g. `ogui add button dialog`. Run `ogui list` to see them.');
      process.exit(1);
    }
    let ok = true;
    for (const name of wanted) {
      // CSS-only components (surface) still install with --react.
      const item = flags.has('--react') && loadItem(`${name}-react`) ? `${name}-react` : name;
      ok = install(item) && ok;
    }
    finish();
    if (!ok) process.exit(1);
    break;
  }
  case 'theme': {
    const name = names[0];
    if (!name || !loadItem(`theme-${name}`)) {
      console.error(`Pick a theme: ${readIndex().filter(isTheme).map((i) => i.name.slice(6)).join(', ')}`);
      process.exit(1);
    }
    install(`theme-${name}`);
    finish();
    console.log(`\nSwitch to it with <html data-og-theme="${name}">.`);
    break;
  }
  case 'list': {
    const all = readIndex();
    const react = new Set(all.filter((i) => i.name.endsWith('-react')).map((i) => i.name.slice(0, -6)));
    console.log('Components (* has a React version):');
    for (const i of all.filter(isComponent)) console.log(`  ${i.name}${react.has(i.name) ? ' *' : ''}`);
    console.log('Themes:');
    for (const i of all.filter(isTheme)) console.log(`  ${i.name.slice(6)}`);
    break;
  }
  default:
    help();
}
