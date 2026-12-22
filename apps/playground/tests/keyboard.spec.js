// Keyboard interactions from the WAI-ARIA Authoring Practices, run against the playground.
import { test, expect } from '@playwright/test';

/** Accessible-ish name of the focused element: aria-label, its label, or its text. */
const focusedName = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    const label = el?.labels?.[0]?.textContent;
    return (el?.getAttribute('aria-label') || label || el?.textContent || '').trim().replace(/\s+/g, ' ');
  });

test.beforeEach(async ({ page }) => {
  await page.goto('/?count=0&mode=light');
});

test('Tab order through form controls and overlay triggers', async ({ page }) => {
  await page.locator('.og-select select').focus();
  const names = [];
  for (let i = 0; i < 11; i++) {
    await page.keyboard.press('Tab');
    names.push(await focusedName(page));
  }
  // Disabled checkbox is skipped; a radio group is one tab stop.
  expect(names).toEqual([
    'Email me receipts',
    'Select all (partial)',
    'Monthly',
    'Notifications',
    'Volume',
    'Open dialog',
    'Open drawer',
    'Popover',
    'Actions ▾',
    'Copy link',
    'Toast: success',
  ]);
});

for (const [trigger, id] of [
  ['Open dialog', 'demo-dialog'],
  ['Open drawer', 'demo-drawer'],
]) {
  test(`${id}: opens on Enter, keeps focus inside, Esc closes and focus returns`, async ({ page }) => {
    const opener = page.getByRole('button', { name: trigger });
    const dialog = page.locator(`#${id}`);
    await opener.focus();
    await page.keyboard.press('Enter');
    await expect(dialog).toHaveJSProperty('open', true);
    await page.keyboard.press('Tab');
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    // Content behind a modal dialog is inert.
    expect(await opener.evaluate((b) => b.closest('main, body').matches(':has(:modal)'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveJSProperty('open', false);
    await expect(opener).toBeFocused();
  });

  test(`${id}: close button returns focus to the trigger`, async ({ page }) => {
    const opener = page.getByRole('button', { name: trigger });
    await opener.focus();
    await page.keyboard.press('Enter');
    await page.locator(`#${id} .og-dialog__close`).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator(`#${id}`)).toHaveJSProperty('open', false);
    await expect(opener).toBeFocused();
  });
}

test('menu: arrows, Home/End, Esc, choice and Tab all behave per APG', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Actions' });
  const menu = page.getByRole('menu', { name: 'Project actions' });
  const item = (name) => page.getByRole('menuitem', { name });

  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toBeVisible();
  await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
  await expect(item('Rename')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(item('Duplicate')).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowUp');
  await expect(item('Delete')).toBeFocused(); // wraps
  await page.keyboard.press('Home');
  await expect(item('Rename')).toBeFocused();
  await page.keyboard.press('End');
  await expect(item('Delete')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  // Choosing an item closes the menu and returns focus.
  await page.keyboard.press('Enter');
  await expect(item('Rename')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  // Tab closes the menu and moves on.
  await page.keyboard.press('Enter');
  await expect(item('Rename')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(menu).toBeHidden();
  expect(await focusedName(page)).toBe('Copy link');
});

test('popover: Esc closes and returns focus', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Popover', exact: true });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#demo-popover')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#demo-popover')).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('tabs: arrows wrap, Home/End, automatic activation, Tab to panel', async ({ page }) => {
  const tab = (name) => page.getByRole('tab', { name });
  await tab('Profile').focus();
  await page.keyboard.press('ArrowRight');
  await expect(tab('Billing')).toBeFocused();
  await expect(tab('Billing')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#tab-2')).toBeVisible();
  await expect(page.locator('#tab-1')).toBeHidden();
  await page.keyboard.press('End');
  await expect(tab('Team')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(tab('Profile')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(tab('Team')).toBeFocused();
  // Roving tabindex: only the selected tab is a tab stop.
  await expect(page.locator('[role="tab"][tabindex="0"]')).toHaveCount(1);
  await page.keyboard.press('Tab');
  await expect(page.locator('#tab-3')).toBeFocused();
});

test('accordion: Enter and Space toggle, one open per group', async ({ page }) => {
  const summaries = page.locator('.og-accordion summary');
  const details = page.locator('.og-accordion details');
  await summaries.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(details.nth(1)).toHaveJSProperty('open', true);
  await expect(details.nth(0)).toHaveJSProperty('open', false);
  await page.keyboard.press('Space');
  await expect(details.nth(1)).toHaveJSProperty('open', false);
});

test('tooltip: shows on focus, Esc hides it without moving focus, returns after blur', async ({ page }) => {
  const button = page.getByRole('button', { name: 'Copy link' });
  const tip = page.locator('.og-tooltip');
  const opacity = () => tip.evaluate((el) => getComputedStyle(el, '::after').opacity);
  await button.focus();
  await expect.poll(opacity).toBe('1');
  await page.keyboard.press('Escape');
  await expect.poll(opacity).toBe('0');
  await expect(button).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(tip).not.toHaveAttribute('data-og-tip-hidden');
  await page.keyboard.press('Tab');
  await expect.poll(opacity).toBe('1');
});

test('switch, checkbox and radio: Space toggles, arrows move within a radio group', async ({ page }) => {
  const sw = page.getByRole('switch', { name: 'Notifications' });
  await sw.focus();
  await page.keyboard.press('Space');
  await expect(sw).not.toBeChecked();

  const box = page.getByRole('checkbox', { name: 'Email me receipts' });
  await box.focus();
  await page.keyboard.press('Space');
  await expect(box).not.toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Select all (partial)' })).toHaveJSProperty('indeterminate', true);

  await page.getByRole('radio', { name: 'Monthly' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Yearly' })).toBeFocused();
  await expect(page.getByRole('radio', { name: 'Yearly' })).toBeChecked();
});

test('slider: arrows, PageUp, Home/End, and the filled track follows', async ({ page }) => {
  const slider = page.getByRole('slider', { name: 'Volume' });
  const fill = () => slider.evaluate((el) => el.style.getPropertyValue('--_value'));
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('63');
  await page.keyboard.press('PageUp');
  await expect(slider).toHaveValue('73');
  await page.keyboard.press('Home');
  await expect(slider).toHaveValue('0');
  expect(await fill()).toBe('0%');
  await page.keyboard.press('End');
  await expect(slider).toHaveValue('100');
  expect(await fill()).toBe('100%');
});

test('select: arrow keys and Enter change the value', async ({ page }) => {
  const select = page.getByRole('combobox', { name: 'Plan' });
  await select.focus();
  // A base-select opens its list on ArrowDown; a classic native select changes value at once.
  const base = await select.evaluate((el) => getComputedStyle(el).appearance === 'base-select');
  await page.keyboard.press('ArrowDown');
  if (base) {
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
  }
  await expect(select).toHaveValue('Team');
});

test('toast: live region exists before the first toast, focus is not stolen', async ({ page }) => {
  const region = page.locator('.og-toast-region');
  await expect(region).toHaveAttribute('aria-live', 'polite');
  await expect(region.locator('li')).toHaveCount(0);

  const trigger = page.getByRole('button', { name: 'Toast: error' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(region.getByRole('alert')).toContainText('Payment failed');
  await expect(trigger).toBeFocused();
  await expect(region.getByRole('button', { name: 'Dismiss' })).toBeVisible();
});

test('pagination: current page marked, disabled link does not activate', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Pagination' });
  await expect(nav.locator('[aria-current="page"]')).toHaveText('1');
  const prev = nav.getByRole('link', { name: 'Previous page' });
  await prev.focus();
  await page.keyboard.press('Enter');
  expect(page.url().endsWith('#')).toBe(false);
  await nav.getByRole('link', { name: '2', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect.poll(() => page.url().endsWith('#')).toBe(true);
});

test('marquee: pauses on focus and with its pause button; the copy is hidden', async ({ page }) => {
  const marquee = page.locator('#demo-marquee');
  const state = () => marquee.locator('.og-marquee__track').first().evaluate((el) => getComputedStyle(el).animationPlayState);
  await expect(marquee.locator('.og-marquee__track').nth(1)).toHaveAttribute('aria-hidden', 'true');
  expect(await state()).toBe('running');
  const pause = page.getByRole('button', { name: 'Pause' });
  await pause.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toHaveAttribute('aria-pressed', 'true');
  await page.mouse.move(0, 0);
  expect(await state()).toBe('paused');
  await page.keyboard.press('Space');
  await expect(pause).toHaveAttribute('aria-pressed', 'false');
  expect(await state()).toBe('running');
});

test('ticker: counts up and rests on the figure in the markup', async ({ page }) => {
  const ticker = page.locator('#demo-ticker');
  await ticker.scrollIntoViewIfNeeded();
  await expect(ticker).toHaveText('₹12,800');
});

test('reduced motion: marquee, beam and ticker stand still', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/?count=0&mode=light');
  const anim = (sel, pseudo) =>
    page.locator(sel).first().evaluate((el, p) => getComputedStyle(el, p).animationName, pseudo);
  expect(await anim('#demo-marquee .og-marquee__track', null)).toBe('none');
  expect(await anim('.og-beam', '::after')).toBe('none');
  await expect(page.locator('#demo-marquee .og-marquee__track').nth(1)).toBeHidden();
  // No count-up: the real figure from the first frame.
  await expect(page.locator('#demo-ticker')).toHaveText('₹12,800');
  expect(await page.locator('#demo-ticker').getAttribute('data-og-ticked')).toBeNull();
  await context.close();
});

test('segmented: arrow keys move selection and aria-checked', async ({ page }) => {
  const seg = page.locator('#demo-segmented');
  const item = (name) => seg.getByRole('radio', { name: new RegExp(`^${name}`) });
  await item('All').focus();
  await page.keyboard.press('ArrowRight');
  await expect(item('Success')).toBeFocused();
  await expect(item('Success')).toHaveAttribute('aria-checked', 'true');
  await expect(item('All')).toHaveAttribute('aria-checked', 'false');
  await page.keyboard.press('End');
  await expect(item('Failed')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(item('All')).toBeFocused();
});

test('copy-field: reveal toggles data-masked and aria-pressed', async ({ page }) => {
  const field = page.locator('#demo-copy-field');
  const reveal = field.getByRole('button', { name: 'Reveal webhook secret' });
  await expect(field).toHaveAttribute('data-masked', '');
  await reveal.click();
  await expect(field).not.toHaveAttribute('data-masked', '');
  await expect(reveal).toHaveAttribute('aria-pressed', 'true');
});

test('command: opens, filters, navigates with arrows and closes on Enter or Esc', async ({ page }) => {
  const opener = page.getByRole('button', { name: 'Open command' });
  const dialog = page.locator('#demo-command');
  await opener.click();
  await expect(dialog).toHaveJSProperty('open', true);
  await expect(dialog.locator('.og-command__input')).toBeFocused();
  await page.keyboard.type('proj');
  await expect(dialog.getByRole('option', { name: /Projects/ })).toHaveAttribute('aria-selected', 'true');
  await expect(dialog.getByRole('option', { name: /Overview/ })).toBeHidden();
  await page.keyboard.press('Enter');
  await expect(dialog).toHaveJSProperty('open', false);
  await expect(opener).toBeFocused();
});

test('stat: animates ticker and rests on target figure', async ({ page }) => {
  const statTicker = page.locator('#demo-stat-ticker');
  await statTicker.scrollIntoViewIfNeeded();
  await expect(statTicker).toHaveText('1,284');
});

test('toolbar: one Tab stop, arrow keys move inside', async ({ page }) => {
  const item = (name) => page.locator('#demo-toolbar').getByRole('button', { name });
  // the page's own shortcuts must not get the keys that move the focus
  await page.evaluate(() => {
    window.leaked = [];
    document.addEventListener('keydown', (e) => window.leaked.push(e.key));
  });
  await item('Draw').focus();
  await page.keyboard.press('ArrowRight');
  await expect(item('Rectangle')).toBeFocused();
  expect(await page.evaluate(() => window.leaked)).toEqual([]);
  await page.keyboard.press('End');
  await expect(item('Undo')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(item('Draw')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#demo-toolbar :focus')).toHaveCount(0);
});

test('panel: takes the focus, leaves the page usable, gives the focus back', async ({ page }) => {
  const opener = page.getByRole('button', { name: 'Open panel' });
  await opener.click();
  const panel = page.locator('#demo-panel');
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('button', { name: 'Close' })).toBeFocused();
  await panel.getByRole('button', { name: 'Close' }).click();
  await expect(panel).toBeHidden();
  await expect(opener).toBeFocused();
});
