import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  minify: true,
  treeshake: true,
  external: ['react', 'react-dom', '@og-ui/core'],
  // Every component may use hooks or the DOM; mark the bundle for the Next.js app router.
  // Not a `banner`: treeshake runs after it and drops the directive.
  async onSuccess() {
    for (const file of ['dist/index.js', 'dist/index.cjs']) {
      await writeFile(file, `"use client";${await readFile(file, 'utf8')}`);
    }
  },
});
