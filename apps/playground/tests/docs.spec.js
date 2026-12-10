// The built docs site, served as static files the way nginx serves it.
import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const root = join(process.cwd(), '..', 'docs', 'out');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.txt': 'text/plain', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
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

  // Home: the app frame's theme picker re-themes its live pane.
  await page.goto('http://localhost:3200/');
  await page.locator('#components').getByRole('button', { name: 'Neubrutalism' }).click();
  await expect(page.locator('.app__pane--open')).toHaveAttribute('data-og-theme', 'brutal');
  expect((await request.get('http://localhost:3200/favicon.svg')).ok()).toBe(true);

  // Docs: the theme picked on one page is remembered on the next; framework tabs switch cleanly.
  await page.goto('http://localhost:3200/docs/components/button/');
  const firstExample = page.locator('.d-example-card').first();
  await expect(firstExample).toContainText('<OgButton');
  await firstExample.getByRole('button', { name: 'Next.js' }).click();
  await expect(firstExample).toContainText('<OgButton');
  await firstExample.getByRole('button', { name: 'Vue' }).click();
  await expect(firstExample).toContainText('<template>');
  await firstExample.getByRole('button', { name: 'Angular' }).click();
  await expect(firstExample).toContainText('@Component(');
  await firstExample.getByRole('button', { name: 'HTML' }).click();
  await expect(firstExample).toContainText('class="og-button');
  await firstExample.getByRole('button', { name: 'React' }).click();

  await page.getByRole('button', { name: 'Neubrutalism' }).first().click();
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
  await expect(page.locator('.og-toast-region .og-toast').last()).toContainText('Invoice sent');

  // Theme & mode propagate to popped toasts when triggered from a themed preview.
  await page.getByRole('button', { name: 'Claymorphism' }).first().click();
  await page.getByRole('button', { name: 'Dark', exact: true }).first().click();
  await page.locator('.d-example').first().getByRole('button', { name: 'Success toast' }).click();
  const clayToast = page.locator('.og-toast-region .og-toast').last();
  await expect(clayToast).toHaveAttribute('data-og-theme', 'clay');
  await expect(clayToast).toHaveAttribute('data-og-mode', 'dark');

  // Bento & Table at desktop width: every image loads and tiles do not horizontally clip.
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const slug of ['bento', 'table']) {
    await page.goto(`http://localhost:3200/docs/components/${slug}/`);
    await page.waitForLoadState('networkidle');
    const brokenImgs = await page.locator('img').evaluateAll((imgs) =>
      imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')),
    );
    expect(brokenImgs, `${slug} broken images`).toEqual([]);
    const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(hasHorizontalOverflow, `${slug} page horizontal overflow`).toBe(false);
  }

  // Ctrl+K search: open, filter, arrow, Enter navigates; "/" opens it too.
  await page.goto('http://localhost:3200/docs/installation/');
  await page.waitForLoadState('networkidle'); // the shortcut is wired on hydration
  await page.keyboard.press('Control+k');
  await expect(page.locator('.d-search__input')).toBeFocused();
  await page.keyboard.type('tab');
  await expect(page.getByRole('option').first()).toContainText('Tabs');
  await expect(page.getByRole('option').first()).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/docs\/components\/tabs\/$/);
  await page.keyboard.press('/');
  await expect(page.locator('.d-search')).toHaveJSProperty('open', true);
  await page.keyboard.type('zzz');
  await expect(page.locator('.d-search__empty')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.d-search')).toHaveJSProperty('open', false);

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

test('docs: table sorts by a column and filters by one column', async ({ page }) => {
  await page.goto('http://localhost:3200/docs/components/table/');
  const preview = page.locator('.d-example-card').first();
  const amounts = () => preview.locator('tbody tr:not([hidden]) td.og-table__num').allTextContents();
  const amount = preview.getByRole('button', { name: 'Amount' });

  await amount.click();
  await expect(amount.locator('xpath=..')).toHaveAttribute('aria-sort', 'ascending');
  expect(await amounts()).toEqual(['$2,150', '$4,200', '$6,400', '$12,800']);
  await amount.click();
  expect(await amounts()).toEqual(['$12,800', '$6,400', '$4,200', '$2,150']);

  await preview.getByRole('searchbox', { name: 'Search clients' }).fill('nor');
  await expect(preview.locator('tbody tr:not([hidden])')).toHaveCount(2); // Northwind, Studio Nord
});
