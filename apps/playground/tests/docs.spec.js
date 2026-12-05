// The built docs site, served as static files the way nginx serves it.
import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const root = join(process.cwd(), '..', 'docs', 'out');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.txt': 'text/plain', '.json': 'application/json', '.woff2': 'font/woff2' };
let server;

// Needs a built site: pnpm --filter @og-ui/docs build
test.skip(!existsSync(root), 'apps/docs/out not built');

test.beforeAll(async () => {
  server = createServer(async (req, res) => {
    let p = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    try {
      if ((await stat(p)).isDirectory()) p = join(p, 'index.html');
      res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' });
      res.end(await readFile(p));
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((r) => server.listen(3200, r));
});
test.afterAll(() => server.close());

test('docs: theme switch, dialog in a preview, toast, llms files, registry', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

  await page.goto('http://localhost:3200/');
  await page.getByRole('button', { name: 'Neubrutalism' }).first().click();
  await expect(page.locator('.d-preview--stage')).toHaveAttribute('data-og-theme', 'brutal');

  await page.goto('http://localhost:3200/docs/components/dialog/');
  await expect(page.locator('.d-preview').first()).toHaveAttribute('data-og-theme', 'brutal'); // remembered
  const opener = page.locator('.d-example').first().getByRole('button', { name: 'Delete project' });
  await opener.click();
  await expect(page.getByRole('dialog', { name: 'Delete project?' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
  // 7 theme tiles + the main preview, all with unique dialog ids
  const ids = await page.locator('dialog').evaluateAll((ds) => ds.map((d) => d.id));
  expect(new Set(ids).size).toBe(ids.length);

  await page.goto('http://localhost:3200/docs/components/toast/');
  await page.locator('.d-example').first().getByRole('button', { name: 'Success toast' }).click();
  await expect(page.locator('.og-toast')).toContainText('Invoice sent');

  const llms = await (await request.get('http://localhost:3200/llms.txt')).text();
  expect(llms).toMatch(/^# OG UI/);
  expect(llms).toContain('/docs/components/tabs/');
  const full = await (await request.get('http://localhost:3200/llms-full.txt')).text();
  expect(full).toContain('class="og-tabs"');
  expect(full).not.toContain('{id}');
  const reg = await (await request.get('http://localhost:3200/r/button.json')).json();
  expect(reg.$schema).toContain('shadcn');

  expect(errors).toEqual([]);
});
