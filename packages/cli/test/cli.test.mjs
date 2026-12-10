// Runs the real CLI against a temp project. Needs `pnpm build` first (it reads registry/).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const bin = fileURLToPath(new URL('../bin/ogui.js', import.meta.url));
const registry = fileURLToPath(new URL('../registry/', import.meta.url));
const run = (cwd, ...args) => execFileSync(process.execPath, [bin, ...args], { cwd, encoding: 'utf8' });

test('init, theme, add (CSS and React) and index.css order', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ogui-'));
  run(dir, 'init', '--theme', 'glass');
  run(dir, 'theme', 'brutal');
  run(dir, 'add', 'button');
  const out = run(dir, 'add', 'dialog', 'menu', '--react');

  for (const f of ['theme.css', 'base.css', 'themes/glass.css', 'themes/brutal.css', 'components/button.css', 'components/dialog.css', 'components/popover.css']) {
    assert.ok(existsSync(join(dir, 'og-ui', f)), f);
  }
  for (const f of ['og-dialog.tsx', 'og-menu.tsx', 'util.ts']) assert.ok(existsSync(join(dir, 'components/og', f)), f);
  assert.match(out, /npm i @og-ui\/core/);

  run(dir, 'add', 'stat', 'copy-field', '--react');
  for (const f of ['components/stat.css', 'components/copy-field.css']) {
    assert.ok(existsSync(join(dir, 'og-ui', f)), f);
  }
  for (const f of ['og-stat.tsx', 'og-ticker.tsx', 'og-copy-field.tsx']) {
    assert.ok(existsSync(join(dir, 'components/og', f)), `components/og/${f}`);
  }

  // Scoped themes never claim :root, so they can't override the default by import order.
  assert.doesNotMatch(readFileSync(join(dir, 'og-ui/themes/brutal.css'), 'utf8'), /:root/);

  const imports = [...readFileSync(join(dir, 'og-ui/index.css'), 'utf8').matchAll(/@import '\.\/(.+)';/g)].map((m) => m[1]);
  assert.deepEqual(imports.slice(0, 4), ['theme.css', 'themes/brutal.css', 'themes/glass.css', 'base.css']);
  assert.ok(imports.includes('components/button.css'));
});

test('keeps files the user changed unless --overwrite', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ogui-'));
  run(dir, 'add', 'badge');
  const file = join(dir, 'og-ui/components/badge.css');
  writeFileSync(file, '/* mine */');
  assert.match(run(dir, 'add', 'badge'), /kept yours/);
  assert.equal(readFileSync(file, 'utf8'), '/* mine */');
  run(dir, 'add', 'badge', '--overwrite');
  assert.notEqual(readFileSync(file, 'utf8'), '/* mine */');
});

test('unknown component fails', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ogui-'));
  assert.throws(() => run(dir, 'add', 'nope'));
});

test('registry items follow the shadcn registry-item shape', () => {
  const { items } = JSON.parse(readFileSync(join(registry, 'index.json'), 'utf8'));
  assert.ok(items.length > 30);
  for (const { name } of items) {
    const item = JSON.parse(readFileSync(join(registry, `${name}.json`), 'utf8'));
    assert.equal(item.$schema, 'https://ui.shadcn.com/schema/registry-item.json');
    assert.match(item.name, /^[a-z0-9-]+$/);
    assert.ok(item.type.startsWith('registry:'));
    for (const f of item.files) {
      assert.equal(f.type, 'registry:file');
      assert.ok(f.target && typeof f.content === 'string' && f.content.length > 0, `${name}: ${f.path}`);
    }
    for (const dep of item.registryDependencies ?? []) assert.match(dep, /^https:\/\/.+\/[a-z0-9-]+\.json$/);
  }
});
