#!/usr/bin/env node
// ogui: copy OG UI components into a project, shadcn-style.
// Early version: copies CSS from an installed @og-ui/core. A hosted registry
// (ui.ogom.in/r/<name>.json) and the MCP server will read the same component list later.
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative } from 'node:path';

const [, , command, ...args] = process.argv;
const require = createRequire(join(process.cwd(), 'package.json'));

function findPackageDist(pkg) {
  try {
    return join(dirname(require.resolve(`${pkg}/package.json`)), 'dist');
  } catch {
    return null;
  }
}

function help() {
  console.log(`ogui: OG UI command line (https://ui.ogom.in)

Usage
  ogui add <component...> [--dir <path>]   Copy component CSS into your project (default dir: og-ui)
  ogui add --all                            Copy every component
  ogui list                                 List available components
  ogui theme <name> [--dir <path>]          Copy a single theme's CSS

Needs @og-ui/core and @og-ui/tokens installed:
  npm i @og-ui/core @og-ui/tokens`);
}

function option(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}

function requireDist(pkg) {
  const dist = findPackageDist(pkg);
  if (!dist || !existsSync(dist)) {
    console.error(`Couldn't find ${pkg} in this project. Install it first: npm i ${pkg}`);
    process.exit(1);
  }
  return dist;
}

function list() {
  const dist = requireDist('@og-ui/core');
  return readdirSync(join(dist, 'components'))
    .filter((f) => f.endsWith('.css'))
    .map((f) => f.slice(0, -4));
}

switch (command) {
  case 'list': {
    console.log(list().join('\n'));
    break;
  }
  case 'add': {
    const available = list();
    const wanted = args.includes('--all') ? available : args.filter((a) => !a.startsWith('--') && a !== option('--dir'));
    if (wanted.length === 0) {
      console.error('Name at least one component, e.g. `ogui add button card`. Run `ogui list` to see them.');
      process.exit(1);
    }
    const out = option('--dir', 'og-ui');
    mkdirSync(out, { recursive: true });
    const dist = requireDist('@og-ui/core');
    for (const name of wanted) {
      if (!available.includes(name)) {
        console.error(`  ✗ ${name}: no such component`);
        continue;
      }
      const target = join(out, `${name}.css`);
      copyFileSync(join(dist, 'components', `${name}.css`), target);
      console.log(`  ✓ ${name} → ${relative(process.cwd(), target)}`);
    }
    break;
  }
  case 'theme': {
    const name = args[0];
    const dist = requireDist('@og-ui/tokens');
    const file = join(dist, 'themes', `${name}.css`);
    if (!name || !existsSync(file)) {
      const names = readdirSync(join(dist, 'themes')).filter((f) => f.endsWith('.css')).map((f) => f.slice(0, -4));
      console.error(`Pick a theme: ${names.join(', ')}`);
      process.exit(1);
    }
    const out = option('--dir', 'og-ui');
    mkdirSync(out, { recursive: true });
    copyFileSync(file, join(out, `theme-${name}.css`));
    console.log(`  ✓ theme ${name} → ${join(out, `theme-${name}.css`)}`);
    break;
  }
  default:
    help();
}
