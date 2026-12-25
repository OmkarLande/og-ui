import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

const dist = new URL('../dist/', import.meta.url);

test('built CSS has no BOM, which would break the first selector', () => {
  const files = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.css'));
  assert.ok(files.length > 0);
  for (const f of files) assert.ok(!readFileSync(new URL(f.replaceAll('\', '/'), dist), 'utf8').includes('﻿'), f);
});
