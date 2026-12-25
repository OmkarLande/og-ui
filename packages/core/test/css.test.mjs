import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

test('built CSS is ASCII: a BOM breaks the first selector, other characters need a charset', () => {
  const files = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.css'));
  assert.ok(files.length > 0);
  for (const f of files) assert.equal(readFileSync(join(dist, f), 'utf8').match(/[^\x00-\x7f]/), null, f);
});
