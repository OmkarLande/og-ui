import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  minify: true,
  treeshake: true,
  // Every component may use hooks or the DOM; mark the bundle for the Next.js app router.
  banner: { js: '"use client";' },
  external: ['react', 'react-dom', '@og-ui/core'],
});
