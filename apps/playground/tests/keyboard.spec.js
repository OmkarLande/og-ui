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

/** Load the playground with extra markup at the top of the page, there before og-ui.js starts. */
async function openWith(page, html) {
  await page.route('**/?count=0&mode=light', async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, body: (await response.text()).replace(/<body[^>]*>/, (tag) => `${tag}${html}`) });
  });
  await page.goto('/?count=0&mode=light');
}

test('vertical toolbar and tabs: up and down move, left and right do not', async ({ page }) => {
  const tab = (n, on) =>
    `<button class="og-tabs__tab" role="tab" aria-controls="v-${n}" aria-selected="${on}" tabindex="${on ? 0 : -1}">Side ${n}</button>`;
  await openWith(
    page,
    `<div class="og-toolbar" role="toolbar" aria-label="Side tools" aria-orientation="vertical">
      <button class="og-button">Pen</button><button class="og-button" disabled>Off</button><button class="og-button">Line</button>
    </div>
    <div class="og-tabs" data-og-tabs>
      <div class="og-tabs__list" role="tablist" aria-label="Side tabs" aria-orientation="vertical">${tab(1, true)}${tab(2, false)}</div>
      <div id="v-1" role="tabpanel">One</div><div id="v-2" role="tabpanel" hidden>Two</div>
    </div>`,
  );
  for (const [role, first, last] of [
    ['button', 'Pen', 'Line'],
    ['tab', 'Side 1', 'Side 2'],
  ]) {
    const item = (name) => page.getByRole(role, { name, exact: true });
    await item(first).focus();
    await page.keyboard.press('ArrowRight');
    await expect(item(first)).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(item(last)).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(item(first)).toBeFocused(); // wraps
    await page.keyboard.press('ArrowUp');
    await expect(item(last)).toBeFocused();
  }
  await expect(page.locator('#v-2')).toBeVisible();
});

test('segmented: all four arrows move and wrap', async ({ page }) => {
  const item = (name) => page.locator('#demo-segmented').getByRole('radio', { name: new RegExp(`^${name}`) });
  await item('All').focus();
  for (const [key, name] of [
    ['ArrowLeft', 'Failed'],
    ['ArrowDown', 'All'],
    ['ArrowUp', 'Failed'],
    ['ArrowRight', 'All'],
  ]) {
    await page.keyboard.press(key);
    await expect(item(name)).toBeFocused();
    await expect(item(name)).toHaveAttribute('aria-checked', 'true');
  }
});

test('command: arrows move the active option and wrap, Home stays in the input', async ({ page }) => {
  await page.getByRole('button', { name: 'Open command' }).click();
  const options = page.locator('#demo-command').getByRole('option');
  const active = () => options.evaluateAll((all) => all.findIndex((el) => el.getAttribute('aria-selected') === 'true'));
  const last = (await options.count()) - 1;
  expect(await active()).toBe(0);
  await page.keyboard.press('ArrowUp');
  expect(await active()).toBe(last);
  await page.keyboard.press('Home');
  expect(await active()).toBe(last);
  await page.keyboard.press('ArrowDown');
  expect(await active()).toBe(0);
  await page.keyboard.press('ArrowDown');
  expect(await active()).toBe(1);
  await expect(page.locator('#demo-command .og-command__input')).toBeFocused();
});

const timeline = (attrs, height) =>
  `<ol class="og-timeline ${attrs}>${[1, 2, 3]
    .map((n) => `<li class="og-timeline__item" style="min-height: ${height}"><span class="og-timeline__marker"></span><button>Step ${n}</button></li>`)
    .join('')}</ol>`;
const timelineState = (page) =>
  page.locator('.og-timeline').first().evaluate((el) => {
    const items = [...el.children];
    return {
      current: items.findIndex((li) => li.getAttribute('aria-current') === 'step'),
      reached: items.filter((li) => li.hasAttribute('data-reached')).length,
      progress: Number(el.style.getPropertyValue('--og-timeline-progress')),
    };
  });

test('timeline: auto steps run on a timer, pause on focus and jump on click', async ({ page }) => {
  await openWith(page, timeline('og-timeline--horizontal" data-og-timeline-auto="800"', '4rem'));
  await expect.poll(async () => (await timelineState(page)).current).toBe(0);
  await expect.poll(async () => (await timelineState(page)).current).toBe(1);
  expect((await timelineState(page)).reached).toBe(2);
  await page.getByRole('button', { name: 'Step 3' }).click();
  expect(await timelineState(page)).toEqual({ current: 2, reached: 3, progress: 1 });
  await page.mouse.move(0, 700);
  await page.waitForTimeout(1200);
  expect((await timelineState(page)).current).toBe(2); // still focused, so still paused
  await page.evaluate(() => document.activeElement.blur());
  await expect.poll(async () => (await timelineState(page)).current).toBe(0); // wraps
});

for (const attr of ['data-og-timeline-progress', 'data-og-timeline-auto']) {
  test(`timeline: ${attr} fills as the page scrolls`, async ({ page }) => {
    await openWith(page, timeline(`" ${attr}`, '30rem'));
    await expect.poll(async () => (await timelineState(page)).reached).toBe(1);
    const { progress } = await timelineState(page);
    await page.mouse.wheel(0, 500);
    await expect.poll(async () => (await timelineState(page)).reached).toBe(2);
    expect((await timelineState(page)).progress).toBeGreaterThan(progress);
    expect((await timelineState(page)).current).toBe(attr.endsWith('auto') ? 1 : -1);
    await page.mouse.wheel(0, 600);
    await expect.poll(() => timelineState(page)).toMatchObject({ reached: 3 });
  });
}

test('carousel: next, previous and dots move it; the active dot follows', async ({ page }) => {
  const slides = [1, 2, 3].map((n) => `<div class="og-carousel__slide" role="group" aria-label="${n} of 3">Slide ${n}</div>`).join('');
  const dots = [1, 2, 3].map((n) => `<button class="og-carousel__dot" aria-label="Slide ${n}"></button>`).join('');
  await openWith(
    page,
    `<div class="og-carousel" data-og-carousel role="region" aria-label="Work"><div class="og-carousel__track" tabindex="0">${slides}</div>
      <button data-og-carousel-prev>Back</button><button data-og-carousel-next>Forward</button><div class="og-carousel__dots">${dots}</div></div>`,
  );
  const carousel = page.getByRole('region', { name: 'Work', exact: true });
  const active = () =>
    carousel.locator('.og-carousel__dot').evaluateAll((all) => all.findIndex((dot) => dot.getAttribute('aria-current') === 'true'));
  expect(await active()).toBe(0);
  await carousel.getByRole('button', { name: 'Forward' }).click();
  await expect.poll(active).toBe(1);
  await carousel.getByRole('button', { name: 'Slide 3' }).click();
  await expect.poll(active).toBe(2);
  await carousel.getByRole('button', { name: 'Back' }).click();
  await expect.poll(active).toBe(1);
});

test('toast: takes the theme, mode, density and accent of the part of the page it came from', async ({ page }) => {
  await page.getByRole('button', { name: 'Toast: success' }).evaluate((button) => {
    const scope = document.createElement('div');
    for (const [name, value] of Object.entries({ theme: 'clay', mode: 'dark', density: 'compact' })) scope.setAttribute(`data-og-${name}`, value);
    scope.style.setProperty('--og-accent', '#0ea5e9');
    button.replaceWith(scope);
    scope.append(button);
  });
  await page.getByRole('button', { name: 'Toast: success' }).click();
  const toast = page.locator('.og-toast');
  await expect(toast).toHaveAttribute('data-og-theme', 'clay');
  await expect(toast).toHaveAttribute('data-og-mode', 'dark');
  await expect(toast).toHaveAttribute('data-og-density', 'compact');
  expect(await toast.evaluate((el) => el.style.getPropertyValue('--og-accent'))).toBe('#0ea5e9');
  await toast.getByRole('button', { name: 'Dismiss' }).click();
  await expect(toast).toHaveCount(0);
});

test('prompt: Enter sends, Shift+Enter adds a line, an empty prompt never sends', async ({ page }) => {
  const form = page.locator('#demo-prompt');
  const input = form.getByRole('textbox', { name: 'Message' });
  await input.focus();
  const oneLine = (await input.boundingBox()).height;

  await page.keyboard.type('   ');
  await page.keyboard.press('Enter');
  await form.getByRole('button', { name: 'Send' }).click();
  await expect(form).not.toHaveAttribute('data-sent');

  await input.fill('First');
  await page.keyboard.press('Shift+Enter');
  await page.keyboard.type('second');
  await expect(input).toHaveValue('First\nsecond');
  expect((await input.boundingBox()).height).toBeGreaterThan(oneLine); // grows with the text
  await page.keyboard.press('Enter');
  await expect(form).toHaveAttribute('data-sent', 'First\nsecond');
  await expect(input).toHaveValue('');
});

test('prompt: Enter that ends an input method composition does not send', async ({ page }) => {
  const form = page.locator('#demo-prompt');
  const input = form.getByRole('textbox');
  await input.fill('にほん');
  for (const init of [{ isComposing: true }, { keyCode: 229 }]) {
    const prevented = await input.evaluate(
      (el, i) => !el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, ...i })),
      init,
    );
    expect(prevented).toBe(false);
  }
  await expect(form).not.toHaveAttribute('data-sent');
});

test('prompt: while busy the same button stops and keeps the focus, and Enter keeps the draft', async ({ page }) => {
  const form = page.locator('#demo-prompt');
  const input = form.getByRole('textbox');
  await input.fill('Hello');
  await form.getByRole('button', { name: 'Send' }).focus();
  await page.keyboard.press('Enter');
  const stop = form.getByRole('button', { name: 'Stop' });
  await expect(stop).toBeFocused();
  await expect(form.getByRole('button', { name: 'Send' })).toHaveCount(0);

  await input.fill('Next');
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('Next');
  await expect(form).toHaveAttribute('data-sent', 'Hello');

  await stop.focus();
  await page.keyboard.press('Space');
  await expect(form.getByRole('button', { name: 'Send' })).toBeFocused();
  await expect(form).not.toHaveAttribute('data-busy');
});

test('prompt: an attachment can be sent without text and removed with the keyboard', async ({ page }) => {
  const form = page.locator('#demo-prompt');
  const input = form.getByRole('textbox');
  await form.getByRole('button', { name: 'Attach a file' }).press('Enter');
  await form.getByRole('button', { name: 'Remove deploy-log.txt' }).press('Enter');
  await expect(form.locator('.og-chip')).toHaveCount(0);
  await expect(input).toBeFocused();
  await form.getByRole('button', { name: 'Attach a file' }).press('Enter');
  await input.press('Enter');
  await expect(form).toHaveAttribute('data-sent', '');
});

test('message: the copy button works from the keyboard; writing and thinking are marked', async ({ page }) => {
  const chat = page.getByRole('log', { name: 'Conversation' });
  const copy = chat.getByRole('button', { name: 'Copy answer' });
  await copy.press('Enter');
  await expect(copy).toHaveAttribute('data-copied', '');
  await expect(chat.getByRole('article', { name: 'You' })).toContainText('Why did the last deploy fail?');
  await expect(chat.getByRole('status')).toHaveText('Thinking…');
  await expect(chat.locator('.og-message__body[aria-busy="true"]')).toHaveCount(1);
});

test('steps: details open with Enter, and the focus stays on a step after its approval', async ({ page }) => {
  const steps = page.locator('#demo-steps');
  const summary = steps.locator('summary').first();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(steps.getByText('schema.sql, routes.ts and deploy.yml')).toBeVisible();

  const step = steps.locator('[data-status="waiting"]');
  await steps.getByRole('button', { name: 'Approve' }).focus();
  await page.keyboard.press('Tab');
  await expect(steps.getByRole('button', { name: 'Decline' })).toBeFocused();
  const li = await step.elementHandle();
  await page.keyboard.press('Enter');
  expect(await li.evaluate((el) => el === document.activeElement)).toBe(true);
  expect(await li.getAttribute('data-status')).toBe('failed');
  await expect(steps.getByRole('button', { name: 'Approve' })).toHaveCount(0);
  await expect(steps.getByText('Declined')).toBeVisible();
});

test('sidebar: collapses to icons, keeps the names and shows them on focus; Esc hides one', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Workspace' });
  const toggle = nav.getByRole('button', { name: 'Sidebar' });
  const inbox = nav.getByRole('link', { name: 'Inbox 4 unread' });
  await expect(inbox).toHaveAttribute('aria-current', 'page');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');

  await toggle.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect((await nav.boundingBox()).width).toBeLessThan(80);
  const label = inbox.locator('.og-sidebar__label');
  const width = async () => (await label.boundingBox()).width;
  expect(await width()).toBeLessThan(2);
  await page.keyboard.press('Tab');
  await expect(inbox).toBeFocused();
  const [box, link] = [await label.boundingBox(), await inbox.boundingBox()];
  expect(box.width).toBeGreaterThan(30);
  expect(box.x).toBeGreaterThan(link.x + link.width); // beside the icon
  await page.keyboard.press('Escape');
  await expect.poll(width).toBeLessThan(2);
  await expect(inbox).toBeFocused();

  await toggle.press('Space');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
});

test('sidebar: a group closes and opens from its heading', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Workspace' });
  const link = nav.getByRole('link', { name: 'Why the deploy failed' });
  await nav.locator('summary').focus();
  await page.keyboard.press('Space');
  await expect(link).toBeHidden();
  await page.keyboard.press('Enter');
  await expect(link).toBeVisible();
});

test('sidebar on a phone: a drawer that Esc, a link and its button close', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  const nav = page.locator('#demo-sidebar');
  const opener = page.locator('[popovertarget="demo-sidebar"]');
  await expect(nav).toBeHidden();

  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(nav).toBeVisible();
  await page.keyboard.press('Tab');
  expect(await nav.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(opener).toBeFocused();

  await page.keyboard.press('Enter');
  await nav.getByRole('link', { name: 'Projects' }).press('Enter');
  await expect(nav).toBeHidden();

  await opener.press('Enter');
  await nav.getByRole('button', { name: 'Sidebar' }).press('Enter');
  await expect(nav).toBeHidden();
  await expect(nav).not.toHaveAttribute('data-collapsed');
});

test('copy: without navigator.clipboard (plain http) it still copies, also inside a dialog', async ({ page }) => {
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined });
    document.body.insertAdjacentHTML(
      'beforeend',
      '<dialog id="copy-dialog"><button data-og-copy="from-dialog">Copy</button><textarea></textarea></dialog>',
    );
    document.getElementById('copy-dialog').showModal();
  });
  const button = page.locator('#copy-dialog button');
  await button.click();
  await expect(button).toHaveAttribute('data-copied', '');
  const box = page.locator('#copy-dialog textarea');
  await box.press('ControlOrMeta+v');
  await expect(box).toHaveValue('from-dialog');
});

test('copy: not marked copied when nothing could be copied', async ({ page }) => {
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined });
    document.execCommand = () => false;
  });
  const button = page.locator('#demo-copy-field [data-og-copy]');
  await button.click();
  // read it once: the mark goes away by itself after 1.8 s
  expect(await button.getAttribute('data-copied')).toBeNull();
});

test('bento: columns follow the width of the grid, not only of the window', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const columns = await page.evaluate(() => {
    document.body.insertAdjacentHTML(
      'beforeend',
      '<div id="bento-box"><div class="og-bento"><div class="og-bento__item og-bento__item--wide"></div><div class="og-bento__item"></div></div></div>',
    );
    const box = document.getElementById('bento-box');
    return [1000, 705, 700, 417, 410, 300].map((width) => {
      box.style.width = `${width}px`;
      return getComputedStyle(box.firstChild).gridTemplateColumns.split(' ').length;
    });
  });
  expect(columns).toEqual([4, 4, 2, 2, 1, 1]);
});

// ---------------------------------------------------------------------------
// Range, number input, rating, one-time code, ring and sparkline

const rangeHandles = (page) => ({
  lo: page.getByRole('slider', { name: 'Minimum price' }),
  hi: page.getByRole('slider', { name: 'Maximum price' }),
  lit: page.locator('#demo-range [data-in-range]'),
});

test('range: two Tab stops, arrow keys move a handle, handles stop at each other', async ({ page }) => {
  const { lo, hi, lit } = rangeHandles(page);
  const values = page.locator('#demo-range [data-og-range-value]');
  // What the page's own listeners see must never be crossed.
  await page.evaluate(() => {
    window.crossed = 0;
    const [a, b] = document.querySelectorAll('#demo-range input');
    for (const el of [a, b]) el.addEventListener('input', () => (window.crossed += a.valueAsNumber > b.valueAsNumber));
  });
  await expect(lit).toHaveCount(6);
  await lo.focus();
  await page.keyboard.press('ArrowRight');
  await expect(lo).toHaveValue('160');
  await expect(values).toHaveText(['160', '450']);
  await page.keyboard.press('End');
  await expect(lo).toHaveValue('450');
  await expect(lit).toHaveCount(0);
  await page.keyboard.press('Tab');
  await expect(hi).toBeFocused();
  await page.keyboard.press('Home');
  await expect(hi).toHaveValue('450');
  await page.keyboard.press('End');
  await expect(hi).toHaveValue('700');
  await expect(values).toHaveText(['450', '700']);
  expect(await page.evaluate(() => window.crossed)).toBe(0);
});

test('range: a press on the track moves the nearer handle, and handles that meet come apart', async ({ page }) => {
  const { lo, hi } = rangeHandles(page);
  await lo.scrollIntoViewIfNeeded();
  const box = await lo.boundingBox();
  const at = (value) => box.x + 9 + (box.width - 18) * (value / 700);
  const y = box.y + box.height / 2;
  const drag = async (from, to) => {
    await page.mouse.move(at(from), y);
    await page.mouse.down();
    await page.mouse.move(at(to), y, { steps: 5 });
    await page.mouse.up();
  };
  await page.mouse.click(at(600), y);
  await expect(hi).toHaveValue('600');
  await page.mouse.click(at(50), y);
  await expect(lo).toHaveValue('50');
  await drag(50, 690); // past the other handle: stops there
  await expect(lo).toHaveValue('600');
  await expect(hi).toHaveValue('600');
  await drag(603, 680);
  await expect(hi).toHaveValue('680');
  await drag(600, 300);
  await expect(lo).toHaveValue('300');
});

test('number input: one Tab stop, arrow keys, buttons that turn off at the limits', async ({ page }) => {
  const input = page.getByRole('spinbutton', { name: 'Seats' });
  const fewer = page.getByRole('button', { name: 'Fewer seats' });
  const more = page.getByRole('button', { name: 'More seats' });
  await input.evaluate((el) => {
    window.events = [];
    for (const type of ['input', 'change']) el.addEventListener(type, () => window.events.push(`${type} ${el.value}`));
  });
  await more.click();
  await expect(input).toHaveValue('3');
  expect(await page.evaluate(() => window.events)).toEqual(['input 3', 'change 3']);
  await input.focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(input).toHaveValue('1');
  await expect(fewer).toBeDisabled();
  await expect(more).toBeEnabled();
  await input.fill('8');
  await expect(more).toBeDisabled();
  await expect(fewer).toBeEnabled();
  await page.keyboard.press('Tab');
  await expect(page.locator('#demo-number :focus')).toHaveCount(0);
});

test('number input: read-only keeps its value, also when it is set after the page loaded', async ({ page }) => {
  const input = page.locator('#demo-seats');
  const more = page.locator('#demo-number [data-og-step="1"]');
  await input.evaluate((el) => {
    window.changes = 0;
    el.addEventListener('change', () => window.changes++);
    el.readOnly = true;
  });
  await more.click(); // og-ui.js can't know yet, so the button still looks active
  await expect(input).toHaveValue('2');
  expect(await page.evaluate(() => window.changes)).toBe(0);
  await expect(more).toBeDisabled();
});

test('number input and range: a form reset and step="any"', async ({ page }) => {
  const number = (attrs) => `<div class="og-number-input"><button type="button" data-og-step="-1">Less</button>
    <input class="og-number-input__field" type="number" ${attrs}><button type="button" data-og-step="1">More</button></div>`;
  await openWith(
    page,
    `${number('step="any" value="1"')}<form id="f">${number('min="0" max="10" step="3" value="6"')}
      <div class="og-range"><input type="range" class="og-range__input" value="20"><input type="range" class="og-range__input" value="60"></div></form>`,
  );
  const form = page.locator('#f');
  const more = form.getByRole('button', { name: 'More' });
  await more.click();
  await expect(form.getByRole('spinbutton')).toHaveValue('9');
  await expect(more).toBeDisabled(); // 12 is over the maximum
  await form.getByRole('slider').first().fill('50');
  await form.evaluate((el) => el.reset());
  await expect(more).toBeEnabled();
  await expect(form.locator('.og-range')).toHaveAttribute('style', /--_from: 0\.2; --_to: 0\.6/);
});

test('rating: arrow keys choose a star, as native radios', async ({ page }) => {
  const star = (n) => page.locator('#demo-rating').getByRole('radio', { name: n === 1 ? '1 star' : `${n} stars` });
  await expect(page.getByRole('group', { name: 'Rate your stay' })).toBeVisible();
  await star(3).focus();
  await page.keyboard.press('ArrowRight');
  await expect(star(4)).toBeChecked();
  await expect(star(4)).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(star(2)).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(page.locator('#demo-rating :focus')).toHaveCount(0);
});

test('one-time code: one input, native editing, a pasted code loses its space', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const code = page.getByRole('textbox', { name: 'Code from your phone' });
  await expect(code).toHaveAttribute('autocomplete', 'one-time-code');
  await code.focus();
  await page.keyboard.type('12345678');
  await expect(code).toHaveValue('123456');
  expect(await code.evaluate((el) => el.scrollLeft)).toBe(0); // the digits stay on their boxes
  await page.keyboard.press('Backspace');
  await expect(code).toHaveValue('12345');
  await page.keyboard.press('ControlOrMeta+A');
  await page.evaluate(() => navigator.clipboard.writeText('987 654'));
  await page.keyboard.press('ControlOrMeta+V');
  await expect(code).toHaveValue('987654');
});

test('one-time code: digits only, unless inputmode allows letters', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const code = page.locator('#demo-otp');
  const paste = async (text) => {
    await page.evaluate((t) => navigator.clipboard.writeText(t), text);
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.press('ControlOrMeta+V');
  };
  await code.focus();
  await page.keyboard.type('f1g h2-d');
  await expect(code).toHaveValue('12');
  await paste('abc');
  await expect(code).toHaveValue('12');
  await paste('G-987654');
  await expect(code).toHaveValue('987654');
  // A page that handles the paste itself keeps it.
  await code.evaluate((el) => el.addEventListener('paste', (e) => e.preventDefault(), { once: true }));
  await paste('G-111111');
  await expect(code).toHaveValue('987654');
  await code.evaluate((el) => (el.inputMode = 'text'));
  await paste('AB1-2CD');
  await expect(code).toHaveValue('AB12CD');
  await page.keyboard.press('Backspace');
  await page.keyboard.type('x');
  await expect(code).toHaveValue('AB12Cx');
});

test('one-time code: the box the next character goes in is marked', async ({ page }) => {
  const active = () => page.locator('#demo-otp ~ .og-otp__box').evaluateAll((boxes) => boxes.flatMap((b, i) => (b.hasAttribute('data-active') ? i : [])));
  await page.locator('#demo-otp').focus();
  await expect.poll(active).toEqual([0]);
  await page.keyboard.type('12');
  await expect.poll(active).toEqual([2]);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(active).toEqual([1]);
  await page.keyboard.press('ControlOrMeta+A');
  await expect.poll(active).toEqual([0, 1]);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.type('3456');
  await expect.poll(active).toEqual([5]);
});

test('text fields: a click recolours the edge, with no ring outside it', async ({ page }) => {
  const expectInside = async (field) => {
    const outline = await page.locator(field).first().evaluate((el) => {
      const s = getComputedStyle(el);
      return { style: s.outlineStyle, outside: parseFloat(s.outlineWidth) + parseFloat(s.outlineOffset) };
    });
    expect(outline.style, field).toBe('solid');
    expect(outline.outside, field).toBeLessThanOrEqual(0);
  };
  // Focused without a click, which opens the native list.
  await page.locator('.og-select select').first().focus();
  await expectInside('.og-select select');
  for (const [click, field] of [
    ['.og-input', '.og-input'],
    ['#demo-prompt .og-prompt__input', '#demo-prompt'],
    ['#demo-seats', '#demo-number'],
    ['#demo-otp', '#demo-otp ~ .og-otp__box[data-active]'],
  ]) {
    await page.locator(click).first().click();
    await expectInside(field);
  }
});

test('dropzone: your own icon replaces the default one', async ({ page }) => {
  const before = () => page.locator('.og-dropzone__icon').first().evaluate((el) => getComputedStyle(el, '::before').content);
  expect(await before()).not.toBe('none');
  await page.locator('.og-dropzone__icon').first().evaluate((el) => el.append(document.createElement('i')));
  expect(await before()).toBe('none');
});

test('text fields: focus shows in forced colours', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.locator('.og-input').first().focus();
  await expect(page.locator('.og-input').first()).toHaveCSS('outline-width', '3px');
});

test('one-time code: a field focused before og-ui.js starts gets its box marked', async ({ page }) => {
  await openWith(page, '<div class="og-otp"><input class="og-otp__input" autofocus><span class="og-otp__box"></span><span class="og-otp__box"></span></div>');
  await expect(page.locator('.og-otp__box[data-active]')).toHaveCount(1);
});

test('ring, sparkline and rating display have a name and a value', async ({ page }) => {
  await expect(page.getByRole('progressbar', { name: 'Storage used' })).toHaveAttribute('aria-valuenow', '72');
  await expect(page.getByRole('meter', { name: 'Battery' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Signups, last 8 weeks: up from 12 to 31' })).toBeVisible();
  await expect(page.getByRole('img', { name: '4.3 out of 5 stars' })).toBeVisible();
});
