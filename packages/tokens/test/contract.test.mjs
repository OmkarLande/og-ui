// Contract snapshot: every --og-* variable each theme emits. A token that disappears or is
// renamed fails here, so a breaking change can't slip into a 1.x release.
// Added a token on purpose? Refresh the snapshot: UPDATE_CONTRACT=1 pnpm --filter @og-ui/tokens test
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const snapFile = new URL('./contract-snapshot.json', import.meta.url);
const { themes, contractVersion } = JSON.parse(readFileSync(new URL('themes.json', dist), 'utf8'));

const emitted = (name) =>
  [...new Set(readFileSync(new URL(`themes/${name}.css`, dist), 'utf8').match(/--og-[a-z0-9-]+(?=:)/g))].sort();

const current = Object.fromEntries(themes.map((t) => [t.name, emitted(t.name)]));

if (process.env.UPDATE_CONTRACT) {
  writeFileSync(snapFile, JSON.stringify({ contractVersion, themes: current }, null, 2) + '\n');
}
const snap = JSON.parse(readFileSync(snapFile, 'utf8'));

test('every theme emits the same variables', () => {
  for (const [name, vars] of Object.entries(current)) assert.deepEqual(vars, current.clean, name);
});

for (const [name, expected] of Object.entries(snap.themes)) {
  test(`${name}: no variable removed or renamed`, () => {
    const vars = current[name] ?? [];
    const missing = expected.filter((v) => !vars.includes(v));
    assert.deepEqual(missing, [], `${name} no longer emits ${missing.join(', ')}. Removing or renaming a token needs contract 2.0.`);
  });
}

test('new variables are recorded in the snapshot', () => {
  for (const [name, vars] of Object.entries(current)) {
    const added = vars.filter((v) => !(snap.themes[name] ?? []).includes(v));
    assert.deepEqual(added, [], `${name} emits new ${added.join(', ')}: run with UPDATE_CONTRACT=1 and give the token a default.`);
  }
});

test('a removed or renamed variable fails', () => {
  const renamed = current.clean.map((v) => (v === '--og-color-divider' ? '--og-color-hairline' : v));
  assert.ok(snap.themes.clean.some((v) => !renamed.includes(v)));
});
