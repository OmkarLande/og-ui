/**
 * OG UI behaviours: the few things HTML and CSS can't do alone.
 *
 * Everything else is native: <dialog> traps focus, popovers light-dismiss, <details>
 * opens and closes, form inputs are real inputs. This file only adds:
 *   - data-og-open / data-og-close for dialogs, drawers and panels, plus click-outside to close
 *   - placing popovers and menus next to the button that opened them
 *   - arrow-key navigation for menus (role="menu"), command palettes ([data-og-command]), .og-toolbar,
 *     tabs ([data-og-tabs]) and segmented controls ([data-og-segmented])
 *   - Enter to send in .og-prompt, collapsing .og-sidebar, and focus after approving a step in .og-steps
 *   - the filled part of range sliders (.og-slider)
 *   - two-handle ranges (.og-range), the buttons of number inputs ([data-og-step]) and .og-otp (pasting, the active box)
 *   - sortable table columns (.og-table__sort) and row filters ([data-og-filter])
 *   - ogToast() notifications
 *   - the pointer light of .og-spotlight, count-up tickers ([data-og-ticker]) and
 *     pause buttons for moving content ([data-og-pause])
 *
 * It uses event delegation on the document, so content added later just works.
 * Import once:  import { initOgUI, ogToast } from '@og-ui/core/og-ui.js'; initOgUI();
 * No framework, no dependencies, about 7 KB gzipped.
 */

let started = false;
let lastInteraction = null;

/** Add one listener for several space-separated event types. */
function on(target, types, listener, options) {
  for (const type of types.split(' ')) target.addEventListener(type, listener, options);
}

/** The nearest match at or above the event's target (which can be the document or a text node). */
function closest(event, selector) {
  return event.target instanceof Element ? event.target.closest(selector) : null;
}

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function rememberInteraction(event) {
  if (event.target instanceof Element) lastInteraction = event.target;
}

/** Start listening. Safe to call more than once. */
export function initOgUI(root = document) {
  syncSliders(root);
  syncFormControls(root);
  watchTickers(root);
  watchCarousels(root);
  watchTimelines(root);
  watchHoverLists(root);
  if (started) return;
  started = true;
  // Screen readers only announce changes to a live region that already existed.
  toastRegion();

  on(document, 'pointerdown click keydown', rememberInteraction, true);
  // Capture: before the page's own handlers, which may stop the event or remove the button.
  on(document, 'submit', onPromptSubmit, true);
  on(document, 'click', onStepAction, true);
  on(document, 'click', onCarouselClick);
  on(document, 'click', onClick);
  // one step before document, so a page's own shortcuts there don't also get the keys used here
  on(document.documentElement, 'keydown', onKeydown);
  on(document, 'focusin', onToolbarFocus);
  on(document, 'focusin pointermove', onLinkPreviewMove, { passive: true });
  on(document, 'pointermove', onPointerMove, { passive: true });
  on(document, 'focusout mouseout', onTooltipLeave);
  on(document, 'input', onInput);
  // Before the page's own listeners, so they never see handles that have crossed.
  on(document, 'input', onRangeInput, true);
  on(document, 'click', onStep);
  on(document, 'beforeinput', onCodeInput);
  on(document, 'paste', onCodePaste);
  on(document, 'focusin input selectionchange', markCodeBox);
  on(document, 'reset', () => setTimeout(() => (syncSliders(document), syncFormControls(document))));
  on(document, 'toggle', onToggle, true);
  on(document, 'dragenter dragover', onDragOver);
  on(document, 'dragleave', onDragLeave);
  on(document, 'drop', onDrop);
  on(window, 'resize scroll', repositionOpenPopovers, { passive: true, capture: true });
  new MutationObserver(onThemeChange).observe(document.documentElement, {
    attributes: true,
    subtree: true,
    attributeFilter: ['data-og-theme', 'data-og-mode'],
  });
}

// ---------------------------------------------------------------------------
// Theme switches: no transitions for the frame the theme changes in

let switching = 0;

function onThemeChange() {
  // Runs as a microtask, before the browser recalculates styles for the change.
  const html = document.documentElement;
  html.setAttribute('data-og-switching', '');
  cancelAnimationFrame(switching);
  switching = requestAnimationFrame(() => {
    switching = requestAnimationFrame(() => html.removeAttribute('data-og-switching'));
  });
}

// ---------------------------------------------------------------------------
// Dialogs and drawers

function onClick(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  // aria-disabled links stay focusable so screen readers find them, but must not activate.
  if (target.closest('a[aria-disabled="true"]')) {
    event.preventDefault();
    return;
  }

  const sorter = target.closest('.og-table__sort');
  if (sorter) return sortTable(sorter);

  const opener = target.closest('[data-og-open]');
  if (opener) {
    const dialog = document.getElementById(opener.getAttribute('data-og-open'));
    if (dialog instanceof HTMLDialogElement) openDialogEl(dialog);
    else if (dialog?.matches('.og-panel')) {
      dialog.hidden = false;
      lastInvoker.set(dialog.id, opener);
      dialog.querySelector('button, input, textarea, select, a[href]')?.focus();
    }
    return;
  }

  const closer = target.closest('[data-og-close]');
  const panel = closer?.closest('.og-panel');
  if (panel) {
    panel.hidden = true;
    lastInvoker.get(panel.id)?.focus();
    return;
  }
  if (closer) {
    closer.closest('dialog')?.close(closer.getAttribute('data-og-close') || undefined);
    return;
  }

  // A click on the dialog element itself (not its content) is a click on the backdrop.
  if (target instanceof HTMLDialogElement && target.matches('.og-dialog') && target.open) {
    const box = target.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (!inside) target.close();
    return;
  }

  const collapse = target.closest('[data-og-sidebar-toggle]');
  if (collapse) {
    const bar = collapse.closest('.og-sidebar');
    // In the drawer there is nothing to collapse: it closes.
    if (bar.matches(':popover-open')) bar.hidePopover();
    else collapse.setAttribute('aria-expanded', String(!bar.toggleAttribute('data-collapsed')));
    return;
  }
  // Following a link closes the drawer, for apps that change page without a reload.
  target.closest('.og-sidebar__link')?.closest('[popover]')?.hidePopover();

  const copyBtn = target.closest('[data-og-copy]');
  if (copyBtn) return handleCopy(copyBtn);

  const revealBtn = target.closest('[data-og-reveal]');
  // defaultPrevented: the React component has already toggled it
  if (revealBtn && !event.defaultPrevented) return handleReveal(revealBtn);

  // Choosing a menu item closes its menu.
  // (A checkbox item leaves it open: people often change more than one.)
  const item = target.closest('[role="menuitem"], [role="menuitemradio"]');
  const menu = item?.closest('[popover]');
  if (menu && !item.hasAttribute('aria-haspopup')) menu.hidePopover();

  // Choosing a command palette item closes its dialog unless kept open.
  target.closest('.og-command__item')?.closest('dialog[data-og-command]:not([data-og-keep-open])')?.close();

  // Remember which button opened a popover, to place the popover next to it.
  const invoker = target.closest('[popovertarget]');
  if (invoker) lastInvoker.set(invoker.getAttribute('popovertarget'), invoker);

  // Tabs
  const tab = target.closest('[role="tab"]');
  if (tab?.closest('[data-og-tabs]')) selectTab(tab);

  // Segmented controls
  const segItem = target.closest('[role="radio"]');
  if (segItem?.closest('[data-og-segmented]')) selectSegmented(segItem);

  // Pause buttons for moving content (WCAG 2.2.2): toggles data-paused on the target.
  const pause = target.closest('[data-og-pause]');
  const moving = pause && document.getElementById(pause.getAttribute('data-og-pause'));
  if (moving) {
    const paused = moving.toggleAttribute('data-paused');
    pause.setAttribute('aria-pressed', String(paused));
  }
}

// ---------------------------------------------------------------------------
// Prompt boxes and agent steps

/** An empty prompt doesn't submit. A busy one asks to stop instead (og-stop on the form). */
function onPromptSubmit(event) {
  const form = event.target;
  if (!form.matches('.og-prompt')) return;
  const busy = form.hasAttribute('data-busy');
  const empty = !form.querySelector('.og-prompt__input')?.value.trim() && !form.querySelector('.og-prompt__attachments > *');
  if (!busy && !empty) return;
  event.preventDefault();
  event.stopPropagation();
  if (busy) form.dispatchEvent(new CustomEvent('og-stop', { bubbles: true }));
}

/** The answer removes the buttons, which would drop the focus: keep it on the step. */
function onStepAction(event) {
  closest(event, '.og-steps__actions button')?.closest('.og-steps__item')?.focus();
}

// ---------------------------------------------------------------------------
// Popovers and menus

const lastInvoker = new Map();

function onToggle(event) {
  const el = event.target;
  if (!(el instanceof HTMLElement) || !el.matches('.og-popover')) return;
  if (event.newState !== 'open') return;

  placePopover(el);
  if (el.getAttribute('role') === 'menu') menuItems(el)[0]?.focus();
}

function placePopover(el) {
  const trigger =
    lastInvoker.get(el.id) || document.querySelector(`[popovertarget="${CSS.escape(el.id)}"]`);
  if (!trigger) return;

  const gap = 6;
  const t = trigger.getBoundingClientRect();
  // not its rect: that is still scaled down while it opens
  const p = { width: el.offsetWidth, height: el.offsetHeight };
  const vw = document.documentElement.clientWidth;
  const vh = document.documentElement.clientHeight;

  let top = t.bottom + gap;
  if (top + p.height > vh - 8 && t.top - gap - p.height > 8) top = t.top - gap - p.height;

  let left = t.left;
  if (left + p.width > vw - 8) left = Math.max(8, t.right - p.width);

  // Beside a column of tools, so it doesn't cover them.
  if (trigger.closest('.og-toolbar[aria-orientation="vertical"]')) {
    top = Math.max(8, Math.min(t.top, vh - 8 - p.height));
    left = t.right + gap + p.width > vw - 8 ? t.left - gap - p.width : t.right + gap;
  }

  el.style.top = `${Math.round(top)}px`;
  el.style.left = `${Math.round(left)}px`;
}

function repositionOpenPopovers() {
  document.querySelectorAll('.og-popover:popover-open').forEach(placePopover);
}

function menuItems(menu) {
  return [...menu.querySelectorAll('[role^="menuitem"]:not([disabled]):not([aria-disabled="true"])')];
}

// ---------------------------------------------------------------------------
// Toolbars: one Tab stop, the arrow keys move inside

/** The toolbar a control belongs to; not for what's in a popover opened from it. */
function toolbarOf(el) {
  const bar = el.closest('.og-toolbar, [popover]');
  return bar?.matches('.og-toolbar') ? bar : null;
}

function toolbarItems(bar) {
  return [...bar.querySelectorAll('button, a[href], input, select')].filter(
    (el) => !el.disabled && toolbarOf(el) === bar && el.checkVisibility(),
  );
}

function onToolbarFocus(event) {
  const bar = event.target instanceof Element && toolbarOf(event.target);
  if (bar) for (const el of toolbarItems(bar)) el.tabIndex = el === event.target ? 0 : -1;
}

// ---------------------------------------------------------------------------
// Keyboard: tooltips, command palettes, menus, toolbars, tabs and segmented controls

/**
 * The item an arrow key, Home or End moves to from `current`, wrapping at the ends.
 * Takes the key from the browser; undefined for any other key.
 */
function moveTo(event, items, current, { vertical = false, horizontal = !vertical } = {}) {
  const i = items.indexOf(current);
  const next = (i + 1) % items.length;
  const previous = Math.max(i, 0) - 1; // -1 is the last item
  const to = {
    ...(vertical && { ArrowDown: next, ArrowUp: previous }),
    ...(horizontal && { ArrowRight: next, ArrowLeft: previous }),
    Home: 0,
    End: -1,
  }[event.key];
  if (to === undefined) return;
  event.preventDefault();
  return items.at(to);
}

const isVertical = (el) => el?.getAttribute('aria-orientation') === 'vertical';

function onKeydown(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  // Global Ctrl+K / Cmd+K for declarative command palettes (<dialog data-og-command-hotkey="k">).
  if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
    const cmd = document.querySelector('dialog[data-og-command-hotkey="k"]');
    if (cmd) {
      event.preventDefault();
      if (cmd.open) cmd.close();
      else openDialogEl(cmd);
      return;
    }
  }

  // Enter sends a prompt, unless the page used the key first or it is choosing a word in an input method
  // (Safari ends the composition before the key arrives, but still marks it 229).
  if (event.key === 'Enter' && !event.shiftKey && target.matches('.og-prompt__input')) {
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    if (!target.form?.hasAttribute('data-busy')) target.form?.requestSubmit();
    return;
  }

  // Esc hides an open tooltip without moving focus (WCAG 1.4.13).
  if (event.key === 'Escape') {
    document
      .querySelectorAll(':is(.og-tooltip, .og-sidebar__link):is(:hover, :focus-within)')
      .forEach((tip) => tip.setAttribute('data-og-tip-hidden', ''));
  }

  const cmdDialog = target.closest('dialog[data-og-command]');
  if (cmdDialog) {
    const items = commandItems(cmdDialog);
    const active = items.find((el) => el.getAttribute('aria-selected') === 'true');
    const inInput = target.matches('.og-command__input');
    if (event.key === 'Enter' && inInput) {
      const current = active ?? items[0];
      if (current) {
        event.preventDefault();
        current.click();
      }
      return;
    }
    // In the input, Home and End move the caret.
    const to = !(inInput && /^(Home|End)$/.test(event.key)) && moveTo(event, items, active, { vertical: true });
    if (to) {
      for (const el of items) el.setAttribute('aria-selected', String(el === to));
      to.scrollIntoView({ block: 'nearest' });
      return;
    }
  }

  const menu = target.closest('[role="menu"]');
  if (menu) {
    const to = moveTo(event, menuItems(menu), target, { vertical: true });
    if (to) {
      event.stopPropagation();
      to.focus();
    } else if (event.key === 'Tab') menu.hidePopover?.();
    return;
  }

  // Fields and radios keep their own arrow keys.
  const bar = target.matches('button:not([role="radio"]), a') && toolbarOf(target);
  if (bar) {
    const to = moveTo(event, toolbarItems(bar), target, { vertical: isVertical(bar) });
    if (to) {
      event.stopPropagation();
      to.focus();
    }
    return;
  }

  const tab = target.closest('[role="tab"]');
  const tabs = tab?.closest('[data-og-tabs]');
  if (tabs) {
    const list = [...tabs.querySelectorAll('[role="tab"]:not([disabled])')];
    const to = moveTo(event, list, tab, { vertical: isVertical(tab.closest('[role="tablist"]')) });
    if (to) {
      selectTab(to);
      to.focus();
    }
    return;
  }

  const seg = target.closest('[role="radio"]');
  const group = seg?.closest('[data-og-segmented]');
  if (group) {
    const list = [...group.querySelectorAll('[role="radio"]:not([disabled]):not([aria-disabled="true"])')];
    const to = moveTo(event, list, seg, { vertical: true, horizontal: true });
    if (to) {
      selectSegmented(to);
      to.focus();
    }
  }
}

/** A tooltip hidden with Esc shows again once focus and the pointer have left it. */
function onTooltipLeave(event) {
  const tip = closest(event, '[data-og-tip-hidden]');
  if (tip && !tip.contains(event.relatedTarget)) tip.removeAttribute('data-og-tip-hidden');
}

function selectTab(tab) {
  const tabs = tab.closest('[data-og-tabs]');
  tabs.querySelectorAll('[role="tab"]').forEach((t) => {
    const selected = t === tab;
    t.setAttribute('aria-selected', String(selected));
    t.tabIndex = selected ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    if (panel) panel.hidden = !selected;
  });
  tabs.dispatchEvent(new CustomEvent('og-tab-change', { detail: { tab }, bubbles: true }));
}

// ---------------------------------------------------------------------------
// Sliders

function onInput(event) {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  if (input.matches('.og-slider')) syncSlider(input);
  if (input.matches('.og-number-input__field')) syncNumberInput(input.closest('.og-number-input'));
  if (input.hasAttribute('data-og-filter')) filterTable(input);
  const cmd = input.matches('.og-command__input') && input.closest('dialog[data-og-command]');
  if (cmd) filterCommand(cmd, input.value);
}

// ---------------------------------------------------------------------------
// Segmented, copy/reveal, command palette & dropzone

function openDialogEl(dialog) {
  dialog.showModal();
  const input = dialog.matches('[data-og-command]') && dialog.querySelector('.og-command__input');
  if (input) {
    input.value = '';
    filterCommand(dialog, '');
    input.focus();
  }
}

function selectSegmented(item) {
  const group = item.closest('[data-og-segmented]');
  group.querySelectorAll('[role="radio"]').forEach((el) => {
    const checked = el === item;
    el.setAttribute('aria-checked', String(checked));
    el.tabIndex = checked ? 0 : -1;
  });
  group.dispatchEvent(new CustomEvent('og-segmented-change', { detail: { item, value: item.dataset.value }, bubbles: true }));
}

const copyTimers = new WeakMap();

async function handleCopy(btn) {
  const explicit = btn.getAttribute('data-og-copy');
  const sourceText =
    explicit ||
    btn.closest('.og-copy-field')?.querySelector('.og-copy-field__value')?.textContent ||
    btn.closest('.og-code-block')?.querySelector('.og-code-block__pre')?.textContent ||
    '';
  if (!sourceText) return;
  try {
    await navigator.clipboard.writeText(sourceText);
  } catch {
    // No permission, or no navigator.clipboard at all: the page is not on HTTPS.
    const ta = document.createElement('textarea');
    ta.value = sourceText;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    btn.after(ta); // not on the body, which is inert behind an open dialog
    ta.select();
    const copied = document.execCommand('copy');
    ta.remove();
    if (!copied) return;
  }
  btn.setAttribute('data-copied', '');
  clearTimeout(copyTimers.get(btn));
  copyTimers.set(
    btn,
    setTimeout(() => btn.removeAttribute('data-copied'), 1800),
  );
  btn.dispatchEvent(new CustomEvent('og-copy', { detail: { text: sourceText }, bubbles: true }));
}

function handleReveal(btn) {
  const field = btn.closest('.og-copy-field');
  if (!field) return;
  const masked = field.toggleAttribute('data-masked');
  btn.setAttribute('aria-pressed', String(!masked));
}

function commandItems(dialog) {
  return [...dialog.querySelectorAll('.og-command__item:not([hidden]):not([disabled]):not([aria-disabled="true"])')];
}

function filterCommand(dialog, raw) {
  const needle = raw.trim().toLowerCase();
  const all = [...dialog.querySelectorAll('.og-command__item')];
  let visible = 0;
  for (const item of all) {
    const hay = `${item.textContent ?? ''} ${item.getAttribute('data-keywords') ?? ''}`.toLowerCase();
    const show = !needle || hay.includes(needle);
    item.hidden = !show;
    if (show) visible++;
  }
  for (const group of dialog.querySelectorAll('.og-command__group')) {
    group.hidden = !group.querySelector('.og-command__item:not([hidden])');
  }
  const empty = dialog.querySelector('.og-command__empty');
  if (empty) empty.hidden = visible > 0;
  const first = commandItems(dialog)[0];
  for (const item of all) item.setAttribute('aria-selected', String(item === first));
}

function onDragOver(event) {
  const zone = closest(event, '[data-og-dropzone]');
  if (!zone) return;
  event.preventDefault();
  zone.setAttribute('data-dragging', '');
}

function onDragLeave(event) {
  const zone = closest(event, '[data-og-dropzone]');
  if (!zone) return;
  if (event.relatedTarget instanceof Node && zone.contains(event.relatedTarget)) return;
  zone.removeAttribute('data-dragging');
}

function onDrop(event) {
  const zone = closest(event, '[data-og-dropzone]');
  if (!zone) return;
  event.preventDefault();
  zone.removeAttribute('data-dragging');
  const files = event.dataTransfer?.files;
  if (!files?.length) return;
  const input = zone.querySelector('input[type="file"]');
  if (input && !input.disabled) {
    try {
      input.files = files;
    } catch {
      /* read-only in older engines; still dispatch og-drop */
    }
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
  zone.dispatchEvent(new CustomEvent('og-drop', { detail: { files: [...files] }, bubbles: true }));
}

// ---------------------------------------------------------------------------
// Tables

/** A cell's sort key: data-og-sort-value if set, else a number when the text is one, else the text. */
function sortKey(cell) {
  const raw = cell?.getAttribute('data-og-sort-value') ?? cell?.textContent.trim() ?? '';
  const num = Number(raw.replace(/[^0-9.\-]/g, ''));
  return raw !== '' && /\d/.test(raw) && !Number.isNaN(num) && !/[a-z]{2}/i.test(raw.replace(/^#/, '')) ? num : raw.toLowerCase();
}

/** <th aria-sort="none"><button class="og-table__sort">Amount</button></th>: ascending, then descending. */
export function sortTable(button) {
  const th = button.closest('th');
  const table = button.closest('table');
  const body = table?.tBodies[0];
  if (!th || !body) return;
  const col = th.cellIndex;
  const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
  for (const other of th.parentElement.children) if (other.hasAttribute('aria-sort')) other.setAttribute('aria-sort', 'none');
  th.setAttribute('aria-sort', dir);
  const sign = dir === 'ascending' ? 1 : -1;
  const rows = [...body.rows].sort((a, b) => {
    const x = sortKey(a.cells[col]);
    const y = sortKey(b.cells[col]);
    if (typeof x === 'number' && typeof y === 'number') return (x - y) * sign;
    return String(x).localeCompare(String(y), undefined, { numeric: true }) * sign;
  });
  body.append(...rows);
}

/** <input data-og-filter="table-id" data-og-filter-col="1">: hides rows whose column (or any cell) lacks the text. */
export function filterTable(input) {
  const table = document.getElementById(input.getAttribute('data-og-filter'));
  const body = table instanceof HTMLTableElement ? table.tBodies[0] : null;
  if (!body) return;
  const q = input.value.trim().toLowerCase();
  const colAttr = input.getAttribute('data-og-filter-col');
  const col = colAttr === null || colAttr === '' ? null : Number(colAttr);
  for (const row of body.rows) {
    const text = (col === null ? row.textContent : row.cells[col]?.textContent ?? '').toLowerCase();
    row.hidden = q !== '' && !text.includes(q);
  }
}

/** How far along a range input is, from 0 to 1. */
function sliderFraction(input) {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  return max === min ? 0 : (Number(input.value) - min) / (max - min);
}

function syncSlider(input) {
  input.style.setProperty('--_value', `${sliderFraction(input) * 100}%`);
}

function syncSliders(root) {
  root.querySelectorAll?.('.og-slider').forEach(syncSlider);
}

// ---------------------------------------------------------------------------
// Two-handle ranges, number inputs and one-time codes

function syncFormControls(root) {
  root.querySelectorAll?.('.og-range').forEach((range) => syncRange(range));
  root.querySelectorAll?.('.og-number-input').forEach(syncNumberInput);
  markCodeBox(); // an autofocused code was focused before the listeners were on
}

function onRangeInput(event) {
  const range = closest(event, '.og-range');
  if (range) syncRange(range, event.target);
}

function syncRange(range, moved) {
  const [lo, hi] = range.querySelectorAll('input');
  if (!hi) return;
  // The moved handle stops at the other one. valueAsNumber, because React misses changes made through value.
  if (lo.valueAsNumber > hi.valueAsNumber) {
    if (moved === lo) lo.valueAsNumber = hi.valueAsNumber;
    else hi.valueAsNumber = lo.valueAsNumber;
  }
  const from = sliderFraction(lo);
  const to = sliderFraction(hi);
  range.style.setProperty('--_from', from);
  range.style.setProperty('--_to', to);
  range.querySelectorAll('.og-range__bar').forEach((bar, i, { length }) => {
    const middle = (i + 0.5) / length;
    bar.toggleAttribute('data-in-range', middle >= from && middle <= to);
  });
  range.querySelectorAll('[data-og-range-value]').forEach((el, i) => (el.textContent = (i ? hi : lo).value));
}

function onStep(event) {
  const button = closest(event, '[data-og-step]');
  const box = button?.closest('.og-number-input');
  const input = box?.querySelector('input');
  if (!input) return;
  const before = input.value;
  step(input, button);
  if (input.value === before) return syncNumberInput(box);
  for (const type of ['input', 'change']) input.dispatchEvent(new Event(type, { bubbles: true }));
}

/** Read-only and disabled inputs keep their value. step="any" has nothing to step by (the browser throws). */
function step(input, button) {
  if (input.readOnly || input.disabled || input.step === 'any') return;
  if (button.dataset.ogStep < 0) input.stepDown();
  else input.stepUp();
}

/** Turns off the button that would change nothing. A copy of the input is stepped to find out: the browser knows the limits. */
function syncNumberInput(box) {
  const input = box.querySelector('input');
  if (!input) return;
  for (const button of box.querySelectorAll('[data-og-step]')) {
    const copy = input.cloneNode();
    step(copy, button);
    button.disabled = copy.value === input.value;
  }
}

/** inputmode="numeric" only picks the phone keyboard, so a code of digits has to refuse the rest itself. */
function onCodeInput(event) {
  if (closest(event, '.og-otp__input')?.inputMode === 'numeric' && /[^0-9]/.test(event.data ?? '')) event.preventDefault();
}

/** "123 456" and "123-456" are one code; maxlength would cut off the end. A code of digits loses its letters too. */
function onCodePaste(event) {
  if (event.defaultPrevented) return;
  const input = closest(event, '.og-otp__input');
  const text = input && event.clipboardData?.getData('text');
  if (!text) return;
  const code = text.replace(input.inputMode === 'numeric' ? /[^0-9]/g : /[\s-]/g, '');
  if (code === text) return;
  event.preventDefault();
  if (code) document.execCommand('insertText', false, code);
}

/** Marks the boxes under the caret or the selection. A full code keeps its last box. */
function markCodeBox() {
  const input = document.activeElement;
  // selectionStart is null on types without a caret, such as number.
  if (!input?.matches('.og-otp__input') || input.selectionStart === null) return;
  const boxes = input.parentElement.querySelectorAll('.og-otp__box');
  const start = Math.min(input.selectionStart, boxes.length - 1);
  boxes.forEach((box, i) => box.toggleAttribute('data-active', i === start || (i > start && i < input.selectionEnd)));
}

// ---------------------------------------------------------------------------
// Spotlight: the light follows a mouse or pen, never touch

function onPointerMove(event) {
  const el = event.pointerType !== 'touch' && closest(event, '.og-spotlight');
  if (!el) return;
  const box = el.getBoundingClientRect();
  el.style.setProperty('--og-spot-x', `${event.clientX - box.left}px`);
  el.style.setProperty('--og-spot-y', `${event.clientY - box.top}px`);
}

// ---------------------------------------------------------------------------
// Tickers: count up to the number written in the markup, once, when first seen

let tickerObserver = null;

function watchTickers(root) {
  if (typeof IntersectionObserver === 'undefined' || reducedMotion()) return;
  tickerObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        tickerObserver.unobserve(entry.target);
        const el = entry.target;
        animateTicker(el, Number(el.getAttribute('data-og-ticker-from') || 0), el.textContent);
      }
    },
    { threshold: 0.5 },
  );
  root.querySelectorAll?.('[data-og-ticker]:not([data-og-ticked])').forEach((el) => {
    el.setAttribute('data-og-ticked', '');
    tickerObserver.observe(el);
  });
}

/** Splits "₹12,800.50 paid" into its prefix, number and suffix, keeping its format. */
export function parseTicker(text) {
  const m = text.match(/-?\d[\d,]*(\.\d+)?/);
  if (!m) return null;
  return {
    prefix: text.slice(0, m.index),
    value: Number(m[0].replaceAll(',', '')),
    decimals: m[1] ? m[1].length - 1 : 0,
    grouped: m[0].includes(','),
    suffix: text.slice(m.index + m[0].length),
  };
}

/** Smoothly animates a ticker element from a numeric start value to a formatted final string. */
export function animateTicker(el, from, finalText, duration = 1200) {
  const t = parseTicker(finalText);
  if (!t || reducedMotion()) {
    el.textContent = finalText;
    return () => {};
  }
  const format = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: t.decimals,
    maximumFractionDigits: t.decimals,
    useGrouping: t.grouped,
  });
  let raf = 0;
  const start = performance.now();
  const frame = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - p) ** 3; // ease-out cubic
    el.textContent = p < 1 ? t.prefix + format.format(from + (t.value - from) * eased) + t.suffix : finalText;
    if (p < 1) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

// ---------------------------------------------------------------------------
// Carousels: CSS scroll-snap slides; this adds prev/next, the active dot and autoplay

const carousels = new WeakMap();

function watchCarousels(root) {
  root.querySelectorAll?.('[data-og-carousel]:not([data-og-carousel-ready])').forEach(setupCarousel);
}

function carouselSlides(el) {
  return [...(el.querySelector('.og-carousel__track')?.children ?? [])];
}

function carouselIndex(el) {
  const left = el.querySelector('.og-carousel__track').getBoundingClientRect().left;
  let best = 0;
  let nearest = Infinity;
  carouselSlides(el).forEach((slide, i) => {
    const d = Math.abs(slide.getBoundingClientRect().left - left);
    if (d < nearest) [best, nearest] = [i, d];
  });
  return best;
}

function goToSlide(el, index) {
  const slides = carouselSlides(el);
  if (!slides.length) return;
  slides[(index + slides.length) % slides.length].scrollIntoView({
    behavior: reducedMotion() ? 'auto' : 'smooth',
    inline: 'start',
    block: 'nearest',
  });
}

function setupCarousel(el) {
  const track = el.querySelector('.og-carousel__track');
  if (!track) return;
  el.setAttribute('data-og-carousel-ready', '');
  const state = { paused: false, hovering: false, frame: 0 };
  carousels.set(el, state);

  const sync = () => {
    const i = carouselIndex(el);
    el.querySelectorAll('.og-carousel__dot').forEach((dot, n) => dot.setAttribute('aria-current', String(n === i)));
  };
  const onScroll = () => {
    cancelAnimationFrame(state.frame);
    state.frame = requestAnimationFrame(sync);
  };
  on(track, 'scroll', onScroll, { passive: true });
  sync();

  const interval = Number(el.getAttribute('data-og-autoplay'));
  if (!interval || reducedMotion()) return;
  on(el, 'pointerenter focusin', () => (state.hovering = true));
  on(el, 'pointerleave focusout', () => (state.hovering = false));
  const timer = setInterval(() => {
    if (!el.isConnected) return clearInterval(timer);
    if (state.paused || state.hovering || document.hidden) return;
    goToSlide(el, carouselIndex(el) + 1);
  }, interval);
}

function onCarouselClick(event) {
  const control = closest(
    event,
    '[data-og-carousel-prev], [data-og-carousel-next], [data-og-carousel-pause], .og-carousel__dot',
  );
  const el = control?.closest('[data-og-carousel]');
  if (!el) return;
  if (control.matches('[data-og-carousel-prev]')) goToSlide(el, carouselIndex(el) - 1);
  else if (control.matches('[data-og-carousel-next]')) goToSlide(el, carouselIndex(el) + 1);
  else if (control.matches('[data-og-carousel-pause]')) {
    const state = carousels.get(el);
    if (!state) return;
    state.paused = !state.paused;
    control.setAttribute('aria-label', state.paused ? 'Play autoplay' : 'Pause autoplay');
    control.setAttribute('aria-pressed', String(state.paused));
  } else goToSlide(el, [...el.querySelectorAll('.og-carousel__dot')].indexOf(control));
}

// ---------------------------------------------------------------------------
// Timelines: scroll progress (data-og-timeline-progress) and auto step cycle (data-og-timeline-auto)

const timelines = new Map(); // <ol> -> { rows: its items with their markers, auto, current: the step it is on }
let timelineFrame = 0;

function watchTimelines(root) {
  const lists =
    root.querySelectorAll?.(':is([data-og-timeline-progress], [data-og-timeline-auto]):not([data-og-timeline-ready])') ?? [];
  for (const el of lists) {
    el.setAttribute('data-og-timeline-ready', '');
    const rows = [...el.querySelectorAll('.og-timeline__item')].map((item) => ({
      item,
      marker: item.querySelector('.og-timeline__marker'),
    }));
    if (reducedMotion()) {
      // No movement: show every marker reached and the line full.
      setTimelineProgress(el, 1);
      rows.forEach(({ item }) => item.setAttribute('data-reached', ''));
      continue;
    }
    if (!timelines.size) on(window, 'scroll resize', queueTimelines, { passive: true });
    const state = { rows, auto: !el.hasAttribute('data-og-timeline-progress') && rows.length > 0, current: 0 };
    timelines.set(el, state);
    if (state.auto) startAutoTimeline(el, state);
  }
  if (timelines.size) queueTimelines();
}

/** Horizontal lists step on a timer. On small screens they stack, and follow the scroll like the others. */
const isHorizontal = (el) => el.classList.contains('og-timeline--horizontal') && innerWidth >= 768;

function setTimelineProgress(el, ratio) {
  el.style.setProperty('--og-timeline-progress', Math.min(1, Math.max(0, ratio)).toFixed(4));
}

function setCurrentStep(state, index) {
  state.current = index;
  state.rows.forEach(({ item }, i) => {
    if (i === index) item.setAttribute('aria-current', 'step');
    else item.removeAttribute('aria-current');
  });
}

function showStep(el, state, index = state.current) {
  const { rows } = state;
  setCurrentStep(state, index % rows.length);
  rows.forEach(({ item }, i) => item.toggleAttribute('data-reached', i <= state.current));

  const list = el.getBoundingClientRect();
  const marker = rows[state.current].marker?.getBoundingClientRect();
  let ratio = 1;
  if (state.current < rows.length - 1 && marker && list.width && list.height) {
    ratio = isHorizontal(el)
      ? (marker.left - list.left + marker.width / 2) / list.width
      : (marker.top - list.top + marker.height / 2) / list.height;
  }
  setTimelineProgress(el, ratio);
}

function startAutoTimeline(el, state) {
  const { rows } = state;
  state.current = Math.max(
    0,
    rows.findIndex(({ item }) => item.getAttribute('aria-current') === 'step'),
  );
  let paused = false;
  let visible = typeof IntersectionObserver === 'undefined';
  if (!visible) {
    new IntersectionObserver((entries) => (visible = entries.at(-1).isIntersecting), { threshold: 0.25 }).observe(el);
  }

  const ms = Number(el.getAttribute('data-og-timeline-auto') || 2600);
  const timer = setInterval(
    () => {
      if (!el.isConnected) clearInterval(timer);
      else if (isHorizontal(el) && visible && !paused) showStep(el, state, state.current + 1);
    },
    Math.max(800, Number.isFinite(ms) ? ms : 2600),
  );

  on(el, 'pointerenter focusin', () => (paused = true));
  on(el, 'pointerleave', () => (paused = el.matches(':focus-within')));
  on(el, 'focusout', (e) => (paused &&= el.contains(e.relatedTarget)));
  on(el, 'click', (e) => {
    const clicked = closest(e, '.og-timeline__item');
    const index = rows.findIndex(({ item }) => item === clicked);
    if (index >= 0) showStep(el, state, index);
  });
}

function queueTimelines() {
  timelineFrame ||= requestAnimationFrame(updateTimelines);
}

function updateTimelines() {
  timelineFrame = 0;
  for (const [el, state] of timelines) {
    if (!el.isConnected) {
      timelines.delete(el);
      continue;
    }
    if (state.auto && isHorizontal(el)) {
      showStep(el, state);
      continue;
    }
    const box = el.getBoundingClientRect();
    // Nothing to see: hidden, or far off screen.
    if (state.auto ? !box.height : box.bottom < -200 || box.top > innerHeight + 200) continue;
    // The "reading line" is about the middle of the screen: what is above it has been passed.
    const line = innerHeight * (state.auto ? 0.55 : 0.5);
    setTimelineProgress(el, (line - box.top) / box.height);
    let last = 0;
    state.rows.forEach(({ item, marker }, i) => {
      const m = marker?.getBoundingClientRect();
      const reached = !!m && m.top + m.height / 2 <= line;
      item.toggleAttribute('data-reached', reached);
      if (reached) last = i;
    });
    if (state.auto) setCurrentStep(state, last);
  }
}

// ---------------------------------------------------------------------------
// Hover image lists: the hovered row's preview follows the pointer, smoothed

function watchHoverLists(root) {
  const lists = root.querySelectorAll?.('[data-og-hover-list]:not([data-og-hover-list-ready])') ?? [];
  for (const el of lists) setupHoverList(el);
}

function setupHoverList(el) {
  el.setAttribute('data-og-hover-list-ready', '');
  const pos = { x: 0, y: 0, tx: 0, ty: 0, frame: 0, inside: false };
  const apply = () => {
    el.style.setProperty('--og-hl-x', `${pos.x.toFixed(1)}px`);
    el.style.setProperty('--og-hl-y', `${pos.y.toFixed(1)}px`);
  };
  const step = () => {
    pos.frame = 0;
    // Ease a fraction of the way each frame; stop once it is within half a pixel.
    pos.x += (pos.tx - pos.x) * 0.2;
    pos.y += (pos.ty - pos.y) * 0.2;
    apply();
    if (Math.abs(pos.tx - pos.x) > 0.5 || Math.abs(pos.ty - pos.y) > 0.5) pos.frame = requestAnimationFrame(step);
  };
  const aim = (x, y, jump) => {
    pos.tx = x;
    pos.ty = y;
    if (jump || reducedMotion()) {
      cancelAnimationFrame(pos.frame);
      pos.frame = 0;
      [pos.x, pos.y] = [x, y];
      apply();
    } else pos.frame ||= requestAnimationFrame(step);
  };

  el.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = el.getBoundingClientRect();
    // Jump on the first move into the list so the preview does not fly in from where it last was.
    aim(e.clientX - box.left, e.clientY - box.top, !pos.inside);
    pos.inside = true;
  });
  el.addEventListener('pointerleave', () => (pos.inside = false));
  // Keyboard: park the preview beside the focused row, in the right third of the list.
  el.addEventListener('focusin', (e) => {
    if (!(e.target instanceof Element) || !e.target.matches(':focus-visible')) return;
    const box = el.getBoundingClientRect();
    const row = e.target.closest('.og-hover-list__item')?.getBoundingClientRect();
    if (row) aim(box.width * 0.66, row.top - box.top + row.height / 2, true);
  });
}

// ---------------------------------------------------------------------------
// Link previews: the card leans towards the pointer and stays on screen; near the top it opens below

function onLinkPreviewMove(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (event.type === 'pointermove' && event.pointerType !== 'mouse') return;
  const link = target.closest('.og-link-preview');
  const card = link?.querySelector('.og-link-preview__card');
  if (!card) return;

  const box = link.getBoundingClientRect();
  const width = card.offsetWidth;
  const height = card.offsetHeight;
  const edge = 8;
  const center = box.left + box.width / 2;
  // Lean half as far as the pointer is from the link's middle (none for keyboard focus), then keep the card inside the screen.
  const lean = event.type === 'pointermove' ? (event.clientX - center) * 0.5 : 0;
  const min = edge + width / 2 - center;
  const max = innerWidth - edge - width / 2 - center;
  link.style.setProperty('--og-lp-x', `${Math.max(min, Math.min(max, lean)).toFixed(1)}px`);
  // Not enough room above: open below.
  if (box.top < height + 16) link.setAttribute('data-og-side', 'bottom');
  else link.removeAttribute('data-og-side');
}

// ---------------------------------------------------------------------------
// Toasts

let region = null;

function toastRegion() {
  if (!region?.isConnected) {
    region = document.createElement('ol');
    region.className = 'og-toast-region';
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-label', 'Notifications');
    document.body.append(region);
  }
  return region;
}

/**
 * Show a notification.
 * @param {string} title
 * @param {{ description?: string, variant?: 'success'|'warning'|'danger'|'accent', duration?: number, theme?: string, mode?: 'light'|'dark'|'auto', source?: Element | null }} [options]
 *   duration in ms; 0 keeps it until closed. Default 4000.
 * @returns {() => void} call to dismiss early
 */
export function ogToast(title, options = {}) {
  const { description, variant, duration = 4000, theme, mode, source } = options;
  const toast = document.createElement('li');
  toast.className = `og-toast${variant ? ` og-toast--${variant}` : ''}`;
  if (variant === 'danger') toast.setAttribute('role', 'alert');

  // A toast takes the theme, mode, density and accent of the part of the page it came from.
  // It sits on the body, so what <html> sets reaches it anyway.
  const origin = source ?? lastInteraction ?? document.activeElement;
  const scope = (selector) => {
    const host = origin instanceof Element ? origin.closest(selector) : null;
    return host === document.documentElement ? null : host;
  };
  for (const [name, own] of [
    ['data-og-theme', theme],
    ['data-og-mode', mode === 'auto' ? null : mode],
    ['data-og-density'],
  ]) {
    const value = own ?? scope(`[${name}]`)?.getAttribute(name);
    if (value) toast.setAttribute(name, value);
  }
  const accentHost = scope('[style*="--og-accent"]');
  for (const name of ['--og-accent', '--og-accent-contrast']) {
    if (accentHost) toast.style.setProperty(name, accentHost.style.getPropertyValue(name));
  }

  const add = (tag, part, text) => {
    const el = document.createElement(tag);
    el.className = `og-toast__${part}`;
    el.textContent = text;
    toast.append(el);
    return el;
  };
  add('div', 'title', title);
  if (description) add('div', 'description', description);
  const close = add('button', 'close', '');
  close.type = 'button';
  close.setAttribute('aria-label', 'Dismiss');

  let timer;
  const dismiss = () => {
    clearTimeout(timer);
    toast.setAttribute('data-leaving', '');
    const ms = parseFloat(getComputedStyle(toast).transitionDuration) * 1000 || 0;
    setTimeout(() => toast.remove(), ms + 20);
  };
  on(close, 'click', dismiss);

  // Pause while hovered or focused, so people can read it.
  const start = () => {
    if (duration > 0) timer = setTimeout(dismiss, duration);
  };
  on(toast, 'mouseenter focusin', () => clearTimeout(timer));
  on(toast, 'mouseleave focusout', start);

  toastRegion().append(toast);
  start();
  return dismiss;
}
