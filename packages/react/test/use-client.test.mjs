import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Needs a build. Without the directive, importing the package in a Next.js server component fails.
for (const file of ['index.js', 'index.cjs']) {
  test(`dist/${file} starts with "use client"`, () => {
    assert.match(readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8'), /^["']use client["'];/);
  });
}
