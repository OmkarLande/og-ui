// React components whose events og-ui.js also hears: each action must take effect once.
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/react.html');
  await expect(page.locator('.og-toast-region')).toBeAttached(); // og-ui.js has started
});

const calls = (page) => page.evaluate(() => window.calls);

test('react command: Enter selects once', async ({ page }) => {
  await page.getByRole('button', { name: 'Open commands' }).click();
  await page.locator('.og-command__input').press('Enter');
  await expect(page.locator('.og-command')).toBeHidden();
  expect(await calls(page)).toEqual(['Alpha']);
});

test('react command: an arrow key moves one option', async ({ page }) => {
  await page.getByRole('button', { name: 'Open commands' }).click();
  await page.locator('.og-command__input').press('ArrowDown');
  await expect(page.locator('.og-command__item[aria-selected="true"]')).toHaveText('Beta');
});

test('react command: closes on Enter when data-og-open opened it', async ({ page }) => {
  await page.getByRole('button', { name: 'Open natively' }).click();
  await page.locator('.og-command__input').press('Enter');
  await expect(page.locator('.og-command')).toBeHidden();
  expect(await calls(page)).toEqual(['Alpha']);
});

test('react command: finds an item by its keywords', async ({ page }) => {
  await page.getByRole('button', { name: 'Open commands' }).click();
  await page.locator('.og-command__input').fill('third');
  await expect(page.locator('.og-command__item')).toHaveText('Gamma');
  await expect(page.locator('.og-command__item')).toBeVisible();
});

test('react dropzone: a drop calls onFiles once and fills the input', async ({ page }) => {
  const zone = page.locator('.og-dropzone');
  const dataTransfer = await page.evaluateHandle(() => {
    const data = new DataTransfer();
    data.items.add(new File(['a'], 'a.txt'));
    return data;
  });
  await zone.dispatchEvent('dragover', { dataTransfer });
  await expect(zone).toHaveAttribute('data-dragging', '');
  await zone.dispatchEvent('drop', { dataTransfer });
  await expect(zone).not.toHaveAttribute('data-dragging', '');
  expect(await calls(page)).toEqual(['a.txt']);
  expect(await zone.locator('input').evaluate((el) => el.files.length)).toBe(1);
});

test('react copy field: reveal shows the value and hides it again', async ({ page }) => {
  const field = page.locator('.og-copy-field');
  const reveal = field.locator('[data-og-reveal]');
  await reveal.click();
  await expect(field.locator('code')).toHaveText('whsec_1234');
  await expect(field).not.toHaveAttribute('data-masked', '');
  await expect(reveal).toHaveAttribute('aria-pressed', 'true');
  await reveal.click();
  await expect(field.locator('code')).toHaveText('•'.repeat(10));
  await expect(field).toHaveAttribute('data-masked', '');
  await expect(reveal).toHaveAttribute('aria-pressed', 'false');
});

test('react prompt, message, step and sidebar: each action takes effect once', async ({ page }) => {
  await page.locator('.og-prompt__input').fill('hi');
  await page.locator('.og-prompt__input').press('Enter');
  await expect(page.locator('.og-prompt__input')).toHaveValue('');
  await page.locator('.og-message__copy').click();
  await expect(page.locator('.og-message__copy')).toHaveAttribute('data-copied', '');
  await page.getByRole('button', { name: 'Approve' }).click();
  const sidebar = page.locator('.og-sidebar');
  const toggle = sidebar.getByRole('button', { name: 'Sidebar' });
  await toggle.click();
  await expect(sidebar).toHaveAttribute('data-collapsed', '');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(sidebar).not.toHaveAttribute('data-collapsed', '');
  expect(await calls(page)).toEqual(['sent hi', 'copied answer', 'approved', 'collapsed true', 'collapsed false']);
});

test('react number input: its buttons follow readOnly, and a press changes the value once', async ({ page }) => {
  const more = page.getByRole('button', { name: 'Increase' });
  const lock = page.getByRole('button', { name: 'Lock or unlock' });
  await expect(more).toBeDisabled();
  await lock.click();
  await more.click();
  await expect(page.getByRole('spinbutton', { name: 'Seats' })).toHaveValue('3');
  expect(await calls(page)).toEqual(['seats 3']);
  await lock.click();
  await expect(more).toBeDisabled();
});
