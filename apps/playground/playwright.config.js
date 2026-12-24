import { defineConfig } from '@playwright/test';

const port = process.env.PORT ?? 5173;

export default defineConfig({
  testDir: 'tests',
  use: { baseURL: `http://localhost:${port}` },
  webServer: { command: `pnpm exec vite --port ${port} --strictPort`, url: `http://localhost:${port}`, reuseExistingServer: true },
  projects: [
    { name: 'a11y', testIgnore: /perf\.spec/ },
    // Timing tests: one worker so themes don't compete for the CPU.
    { name: 'perf', testMatch: /perf\.spec/, workers: 1, timeout: 120_000 },
  ],
});
