// The built docs site, served as static files the way nginx serves it.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const port = Number(process.env.DOCS_PORT ?? 3200);
const site = `http://localhost:${port}`;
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
  await new Promise((r) => server.listen(port, r));
});
test.afterAll(() => server.close());

test('docs: theme switch, dialog in a preview, toast, llms files, registry', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

  // Home: the app frame's theme picker re-themes its live pane.
  await page.goto(`${site}/`);
  await page.locator('#components').getByRole('button', { name: 'Neubrutalism' }).click();
  await expect(page.locator('.app__pane--open')).toHaveAttribute('data-og-theme', 'brutal');
  expect((await request.get(`${site}/favicon.svg`)).ok()).toBe(true);

  // Docs: the theme picked on one page is remembered on the next; framework tabs switch cleanly.
  await page.goto(`${site}/docs/components/button/`);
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
  await page.goto(`${site}/docs/components/dialog/`);
  await expect(page.locator('.d-preview').first()).toHaveAttribute('data-og-theme', 'brutal'); // remembered
  const opener = page.locator('.d-example').first().getByRole('button', { name: 'Delete project' });
  await opener.click();
  await expect(page.getByRole('dialog', { name: 'Delete project?' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
  // 7 theme tiles + the main preview, all with unique dialog ids
  const ids = await page.locator('dialog').evaluateAll((ds) => ds.map((d) => d.id));
  expect(new Set(ids).size).toBe(ids.length);

  await page.goto(`${site}/docs/components/toast/`);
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
    await page.goto(`${site}/docs/components/${slug}/`);
    await page.waitForLoadState('networkidle');
    const brokenImgs = await page.locator('img').evaluateAll((imgs) =>
      imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')),
    );
    expect(brokenImgs, `${slug} broken images`).toEqual([]);
    const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(hasHorizontalOverflow, `${slug} page horizontal overflow`).toBe(false);
  }

  // Ctrl+K search: open, filter, arrow, Enter navigates; "/" opens it too.
  await page.goto(`${site}/docs/installation/`);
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

  const llms = await (await request.get(`${site}/llms.txt`)).text();
  expect(llms).toMatch(/^# OG UI/);
  expect(llms).toContain('/docs/components/tabs/');
  const full = await (await request.get(`${site}/llms-full.txt`)).text();
  expect(full).toContain('class="og-tabs"');
  expect(full).not.toContain('{id}');
  const reg = await (await request.get(`${site}/r/button.json`)).json();
  expect(reg.$schema).toContain('shadcn');

  expect(errors).toEqual([]);
});

test('docs: table sorts by a column and filters by one column', async ({ page }) => {
  await page.goto(`${site}/docs/components/table/`);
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

test('docs: the site styles for code, keys and focus stay out of the previews', async ({ page }) => {
  await page.goto(`${site}/docs/components/copy-field/`);
  await expect(page.locator('.d-preview .og-copy-field__value').first()).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await page.goto(`${site}/docs/components/prompt/`);
  const input = page.locator('.d-preview .og-prompt__input').first();
  await input.click();
  await expect(input).toHaveCSS('outline-style', 'none');
});

test('docs: the mode switch works, survives a reload and carries between home and docs', async ({ page }) => {
  const html = page.locator('html');
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const toggle = page.getByRole('button', { name: 'Dark mode for this site' });

  await page.emulateMedia({ colorScheme: 'dark' }); // the site starts light even when the system is dark
  await page.goto(`${site}/`);
  await expect(html).toHaveAttribute('data-og-mode', 'light');
  expect(await bg()).toBe('rgb(242, 240, 239)');

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(await bg()).toBe('rgb(30, 30, 30)');
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#1e1e1e');
  await expect(page.locator('.app__pane--open')).toHaveAttribute('data-og-mode', 'dark'); // previews follow

  // No flash: the mode is already dark when the page starts to parse its body.
  await page.addInitScript(() => {
    new MutationObserver((_, watcher) => {
      if (!document.body) return;
      window.modeAtBody = document.documentElement.dataset.ogMode;
      watcher.disconnect();
    }).observe(document, { childList: true, subtree: true });
  });
  await page.reload();
  expect(await page.evaluate(() => window.modeAtBody)).toBe('dark');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');

  await page.goto(`${site}/docs/components/button/`);
  expect(await page.evaluate(() => window.modeAtBody)).toBe('dark');
  expect(await bg()).toBe('rgb(30, 30, 30)');
  await expect(page.locator('.d-preview').first()).toHaveAttribute('data-og-mode', 'dark');
  await toggle.click();
  await expect(page.locator('.d-preview').first()).toHaveAttribute('data-og-mode', 'light');
  await page.goto(`${site}/`);
  await expect(html).toHaveAttribute('data-og-mode', 'light');
});

test('docs: custom page colours reach the previews, are remembered and reset', async ({ page }) => {
  const preview = page.locator('.d-preview').first();
  const bg = () => preview.evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.goto(`${site}/docs/components/card/`);
  await page.getByLabel('Light page colour').fill('#e8f0ff');
  await expect.poll(bg).toBe('rgb(232, 240, 255)');
  await page.getByLabel('Dark page colour').fill('#1a1a2e'); // shows the mode being edited
  await expect(preview).toHaveAttribute('data-og-mode', 'dark');
  await expect.poll(bg).toBe('rgb(26, 26, 46)');
  await page.reload();
  await expect.poll(bg).toBe('rgb(26, 26, 46)');
  await page.getByRole('button', { name: 'Reset page colours' }).click();
  await expect.poll(bg).toBe('rgb(30, 30, 30)');
});

for (const mode of ['light', 'dark']) {
  for (const path of ['/', '/docs/components/button/']) {
    test(`docs axe: ${path} ${mode}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((m) => localStorage.setItem('og-site-mode', m), mode);
      await page.goto(`${site}${path}`);
      await page.waitForLoadState('networkidle');
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      const bad = violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target} ${n.failureSummary?.split('\n')[1] ?? ''}`).join(' | ')}`);
      expect(bad, bad.join('\n')).toEqual([]);
    });
  }
}
