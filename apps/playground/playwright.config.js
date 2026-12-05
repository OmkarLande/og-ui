import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  use: { baseURL: 'http://localhost:5173' },
  webServer: { command: 'pnpm exec vite --port 5173 --strictPort', url: 'http://localhost:5173', reuseExistingServer: true },
  projects: [
    { name: 'a11y', testIgnore: /perf\.spec/ },
    // Timing tests: one worker so themes don't compete for the CPU.
    { name: 'perf', testMatch: /perf\.spec/, workers: 1, timeout: 120_000 },
  ],
});
