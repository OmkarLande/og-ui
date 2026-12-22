/**
 * OG UI behaviours: the few things HTML and CSS can't do alone.
 *
 * Everything else is native: <dialog> traps focus, popovers light-dismiss, <details>
 * opens and closes, form inputs are real inputs. This file only adds:
 *   - data-og-open / data-og-close for dialogs, drawers and panels, plus click-outside to close
 *   - placing popovers and menus next to the button that opened them
 *   - arrow-key navigation for menus (role="menu"), tabs ([data-og-tabs]) and .og-toolbar
 *   - the filled part of range sliders (.og-slider)
 *   - sortable table columns (.og-table__sort) and row filters ([data-og-filter])
 *   - ogToast() notifications
 *   - the pointer light of .og-spotlight, count-up tickers ([data-og-ticker]) and
 *     pause buttons for moving content ([data-og-pause])
 *
 * It uses event delegation on the document, so content added later just works.
 * Import once:  import { initOgUI, ogToast } from '@og-ui/core/og-ui.js'; initOgUI();
 * No framework, no dependencies, about 3 KB gzipped.
 */

let started = false;
let lastInteraction = null;

function rememberInteraction(event) {
  if (event.target instanceof Element) lastInteraction = event.target;
}

/** Start listening. Safe to call more than once. */
export function initOgUI(root = document) {
  syncSliders(root);
  watchTickers(root);
  watchCarousels(root);
  watchTimelines(root);
  watchHoverLists(root);
  if (started) return;
  started = true;
  document.addEventListener('click', onCarouselClick);
  document.addEventListener('pointermove', onLinkPreviewMove, { passive: true });
  document.addEventListener('focusin', onLinkPreviewMove);
  document.addEventListener('focusin', onToolbarFocus);
  // Screen readers only announce changes to a live region that already existed.
  toastRegion();

  document.addEventListener('pointerdown', rememberInteraction, true);
  document.addEventListener('click', rememberInteraction, true);
  document.addEventListener('keydown', rememberInteraction, true);
  document.addEventListener('click', onClick);
  // one step before document, so a page's own shortcuts there don't also get the keys used here
  document.documentElement.addEventListener('keydown', onKeydown);
  document.addEventListener('focusout', onTooltipLeave);
  document.addEventListener('mouseout', onTooltipLeave);
  document.addEventListener('input', onInput);
  document.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('toggle', onToggle, true);
  document.addEventListener('dragenter', onDragOver);
  document.addEventListener('dragover', onDragOver);
  document.addEventListener('dragleave', onDragLeave);
  document.addEventListener('drop', onDrop);
  window.addEventListener('resize', repositionOpenPopovers, { passive: true });
  window.addEventListener('scroll', repositionOpenPopovers, { passive: true, capture: true });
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
  if (sorter) {
    sortTable(sorter);
    return;
  }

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

  const copyBtn = target.closest('[data-og-copy]');
  if (copyBtn) {
    handleCopy(copyBtn);
    return;
  }

  const revealBtn = target.closest('[data-og-reveal]');
  if (revealBtn) {
    handleReveal(revealBtn);
    return;
  }

  // Choosing a menu item closes its menu.
  // (A checkbox item leaves it open: people often change more than one.)
  const item = target.closest('[role="menuitem"], [role="menuitemradio"]');
  const menu = item?.closest('[popover]');
  if (menu && !item.hasAttribute('aria-haspopup')) menu.hidePopover();

  // Choosing a command palette item closes its dialog unless kept open.
  const cmdItem = target.closest('.og-command__item');
  const cmdDialog = cmdItem?.closest('dialog[data-og-command]');
  if (cmdDialog instanceof HTMLDialogElement && !cmdDialog.hasAttribute('data-og-keep-open')) {
    cmdDialog.close();
  }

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
// Popovers and menus

const lastInvoker = new Map();

function onToggle(event) {
  const el = event.target;
  if (!(el instanceof HTMLElement) || !el.matches('.og-popover')) return;
  if (event.newState !== 'open') return;

  placePopover(el);
  if (el.getAttribute('role') === 'menu') {
    const items = menuItems(el);
    items[0]?.focus();
  }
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
// Keyboard: tooltips, menus and tabs

function onKeydown(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  // Global Ctrl+K / Cmd+K for declarative command palettes (<dialog data-og-command-hotkey="k">).
  if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
    const cmd = document.querySelector('dialog[data-og-command-hotkey="k"]');
    if (cmd instanceof HTMLDialogElement) {
      event.preventDefault();
      if (cmd.open) cmd.close();
      else openDialogEl(cmd);
      return;
    }
  }

  // Esc hides an open tooltip without moving focus (WCAG 1.4.13).
  if (event.key === 'Escape') {
    document
      .querySelectorAll('.og-tooltip:hover, .og-tooltip:focus-within')
      .forEach((tip) => tip.setAttribute('data-og-tip-hidden', ''));
  }

  const cmdDialog = target.closest('dialog[data-og-command]');
  if (cmdDialog instanceof HTMLDialogElement) {
    const items = commandItems(cmdDialog);
    const activeIdx = items.findIndex((el) => el.getAttribute('aria-selected') === 'true');
    const setActive = (idx) => {
      if (!items.length) return;
      const next = items[(idx + items.length) % items.length];
      for (const el of items) el.setAttribute('aria-selected', String(el === next));
      next.scrollIntoView({ block: 'nearest' });
    };
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(activeIdx + 1);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(activeIdx <= 0 ? items.length - 1 : activeIdx - 1);
      return;
    }
    if (event.key === 'Home' && !target.matches('.og-command__input')) {
      event.preventDefault();
      setActive(0);
      return;
    }
    if (event.key === 'End' && !target.matches('.og-command__input')) {
      event.preventDefault();
      setActive(items.length - 1);
      return;
    }
    if (event.key === 'Enter' && target.matches('.og-command__input')) {
      const current = items[activeIdx >= 0 ? activeIdx : 0];
      if (current) {
        event.preventDefault();
        current.click();
      }
      return;
    }
  }

  const menu = target.closest('[role="menu"]');
  if (menu) {
    const items = menuItems(menu);
    const i = items.indexOf(target);
    const go = (n) => {
      event.preventDefault();
      event.stopPropagation();
      items[(n + items.length) % items.length]?.focus();
    };
    if (event.key === 'ArrowDown') go(i + 1);
    else if (event.key === 'ArrowUp') go(i - 1);
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(items.length - 1);
    else if (event.key === 'Tab') menu.hidePopover?.();
    return;
  }

  // Fields and radios keep their own arrow keys.
  const bar = target.matches('button:not([role="radio"]), a') && toolbarOf(target);
  if (bar) {
    const items = toolbarItems(bar);
    const i = items.indexOf(target);
    const vertical = bar.getAttribute('aria-orientation') === 'vertical';
    let to = null;
    if (event.key === (vertical ? 'ArrowDown' : 'ArrowRight')) to = items[(i + 1) % items.length];
    else if (event.key === (vertical ? 'ArrowUp' : 'ArrowLeft')) to = items.at(i - 1);
    else if (event.key === 'Home') to = items[0];
    else if (event.key === 'End') to = items.at(-1);
    if (to) {
      event.preventDefault();
      event.stopPropagation();
      to.focus();
    }
    return;
  }

  const tab = target.closest('[role="tab"]');
  const tabs = tab?.closest('[data-og-tabs]');
  if (tabs) {
    const list = [...tabs.querySelectorAll('[role="tab"]:not([disabled])')];
    const i = list.indexOf(tab);
    const vertical = tab.closest('[role="tablist"]')?.getAttribute('aria-orientation') === 'vertical';
    const next = vertical ? 'ArrowDown' : 'ArrowRight';
    const prev = vertical ? 'ArrowUp' : 'ArrowLeft';
    let to = null;
    if (event.key === next) to = list[(i + 1) % list.length];
    else if (event.key === prev) to = list[(i - 1 + list.length) % list.length];
    else if (event.key === 'Home') to = list[0];
    else if (event.key === 'End') to = list[list.length - 1];
    if (to) {
      event.preventDefault();
      selectTab(to);
      to.focus();
    }
    return;
  }

  const seg = target.closest('[role="radio"]');
  const segGroup = seg?.closest('[data-og-segmented]');
  if (segGroup) {
    const list = [...segGroup.querySelectorAll('[role="radio"]:not([disabled]):not([aria-disabled="true"])')];
    const i = list.indexOf(seg);
    let to = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') to = list[(i + 1) % list.length];
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') to = list[(i - 1 + list.length) % list.length];
    else if (event.key === 'Home') to = list[0];
    else if (event.key === 'End') to = list[list.length - 1];
    if (to) {
      event.preventDefault();
      selectSegmented(to);
      to.focus();
    }
  }
}

/** A tooltip hidden with Esc shows again once focus and the pointer have left it. */
function onTooltipLeave(event) {
  const tip = event.target instanceof Element && event.target.closest('.og-tooltip[data-og-tip-hidden]');
  if (tip && !tip.contains(event.relatedTarget)) tip.removeAttribute('data-og-tip-hidden');
}

function selectTab(tab) {
  const tabs = tab.closest('[data-og-tabs]');
  tabs.querySelectorAll('[role="tab"]').forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    if (panel) panel.hidden = !on;
  });
  tabs.dispatchEvent(new CustomEvent('og-tab-change', { detail: { tab }, bubbles: true }));
}

// ---------------------------------------------------------------------------
// Sliders

function onInput(event) {
  if (event.target instanceof HTMLInputElement && event.target.matches('.og-slider')) {
    syncSlider(event.target);
  }
  if (event.target instanceof HTMLInputElement && event.target.hasAttribute('data-og-filter')) {
    filterTable(event.target);
  }
  if (event.target instanceof HTMLInputElement && event.target.matches('.og-command__input')) {
    const cmd = event.target.closest('dialog[data-og-command]');
    if (cmd) filterCommand(cmd, event.target.value);
  }
}

// ---------------------------------------------------------------------------
// Segmented, copy/reveal, command palette & dropzone

function openDialogEl(dialog) {
  dialog.showModal();
  if (dialog.matches('[data-og-command]')) {
    const input = dialog.querySelector('.og-command__input');
    if (input instanceof HTMLInputElement) {
      input.value = '';
      filterCommand(dialog, '');
      input.focus();
    }
  }
}

function selectSegmented(item) {
  const group = item.closest('[data-og-segmented]');
  if (!group) return;
  group.querySelectorAll('[role="radio"]').forEach((el) => {
    const on = el === item;
    el.setAttribute('aria-checked', String(on));
    el.tabIndex = on ? 0 : -1;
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
    await navigator.clipboard?.writeText(sourceText);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = sourceText;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    document.execCommand?.('copy');
    ta.remove();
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
    const hasVisible = [...group.querySelectorAll('.og-command__item')].some((el) => !el.hidden);
    group.hidden = !hasVisible;
  }
  const empty = dialog.querySelector('.og-command__empty');
  if (empty) empty.hidden = visible > 0;
  const first = commandItems(dialog)[0];
  for (const item of all) item.setAttribute('aria-selected', String(item === first));
}

function onDragOver(event) {
  const zone = event.target instanceof Element ? event.target.closest('[data-og-dropzone]') : null;
  if (!zone) return;
  event.preventDefault();
  zone.setAttribute('data-dragging', '');
}

function onDragLeave(event) {
  const zone = event.target instanceof Element ? event.target.closest('[data-og-dropzone]') : null;
  if (!zone) return;
  if (event.relatedTarget instanceof Node && zone.contains(event.relatedTarget)) return;
  zone.removeAttribute('data-dragging');
}

function onDrop(event) {
  const zone = event.target instanceof Element ? event.target.closest('[data-og-dropzone]') : null;
  if (!zone) return;
  event.preventDefault();
  zone.removeAttribute('data-dragging');
  const files = event.dataTransfer?.files;
  if (!files?.length) return;
  const input = zone.querySelector('input[type="file"]');
  if (input instanceof HTMLInputElement && !input.disabled) {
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

function syncSlider(input) {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const pct = max === min ? 0 : ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--_value', `${pct}%`);
}

function syncSliders(root) {
  root.querySelectorAll?.('.og-slider').forEach(syncSlider);
}

// ---------------------------------------------------------------------------
// Spotlight: the light follows a mouse or pen, never touch

function onPointerMove(event) {
  if (event.pointerType === 'touch' || !(event.target instanceof Element)) return;
  const el = event.target.closest('.og-spotlight');
  if (!el) return;
  const box = el.getBoundingClientRect();
  el.style.setProperty('--og-spot-x', `${event.clientX - box.left}px`);
  el.style.setProperty('--og-spot-y', `${event.clientY - box.top}px`);
}

// ---------------------------------------------------------------------------
// Tickers: count up to the number written in the markup, once, when first seen

let tickerObserver = null;

function watchTickers(root) {
  if (typeof IntersectionObserver === 'undefined') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  tickerObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        tickerObserver.unobserve(entry.target);
        countUp(entry.target);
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

function countUp(el) {
  const final = el.textContent;
  const from = Number(el.getAttribute('data-og-ticker-from') || 0);
  animateTicker(el, from, final);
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
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  track.addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(state.frame);
      state.frame = requestAnimationFrame(sync);
    },
    { passive: true },
  );
  sync();

  const interval = Number(el.getAttribute('data-og-autoplay'));
  if (!interval || reducedMotion()) return;
  const hold = (on) => () => (state.hovering = on);
  el.addEventListener('pointerenter', hold(true));
  el.addEventListener('pointerleave', hold(false));
  el.addEventListener('focusin', hold(true));
  el.addEventListener('focusout', hold(false));
  const timer = setInterval(() => {
    if (!el.isConnected) return clearInterval(timer);
    if (state.paused || state.hovering || document.hidden) return;
    goToSlide(el, carouselIndex(el) + 1);
  }, interval);
}

function onCarouselClick(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const control = target.closest(
    '[data-og-carousel-prev], [data-og-carousel-next], [data-og-carousel-pause], .og-carousel__dot',
  );
  const el = control?.closest('[data-og-carousel]');
  if (!control || !el) return;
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

const timelines = new Map(); // <ol> -> its markers, paired with their items
let timelineFrame = 0;
let timelinesWired = false;

function watchTimelines(root) {
  const lists = root.querySelectorAll?.('[data-og-timeline-progress]:not([data-og-timeline-ready])') ?? [];
  for (const el of lists) {
    el.setAttribute('data-og-timeline-ready', '');
    timelines.set(
      el,
      [...el.querySelectorAll('.og-timeline__item')].map((item) => ({
        item,
        marker: item.querySelector('.og-timeline__marker'),
      })),
    );
  }
  watchAutoTimelines(root);
  if (!timelines.size) return;
  if (reducedMotion()) {
    // No movement: show every marker reached and the line full.
    for (const [el, rows] of timelines) {
      el.style.setProperty('--og-timeline-progress', '1');
      rows.forEach(({ item }) => item.setAttribute('data-reached', ''));
    }
    return;
  }
  if (!timelinesWired) {
    timelinesWired = true;
    addEventListener('scroll', queueTimelines, { passive: true });
    addEventListener('resize', queueTimelines, { passive: true });
  }
  queueTimelines();
}

function watchAutoTimelines(root) {
  const autoLists = root.querySelectorAll?.('[data-og-timeline-auto]:not([data-og-timeline-ready])') ?? [];
  for (const el of autoLists) {
    el.setAttribute('data-og-timeline-ready', '');
    const rows = [...el.querySelectorAll('.og-timeline__item')].map((item) => ({
      item,
      marker: item.querySelector('.og-timeline__marker'),
    }));
    if (!rows.length) continue;

    if (reducedMotion()) {
      el.style.setProperty('--og-timeline-progress', '1');
      rows.forEach(({ item }) => item.setAttribute('data-reached', ''));
      continue;
    }

    const rawMs = Number(el.getAttribute('data-og-timeline-auto') || 2600);
    const intervalMs = Math.max(800, Number.isFinite(rawMs) ? rawMs : 2600);
    let idx = Math.max(
      0,
      rows.findIndex((r) => r.item.getAttribute('aria-current') === 'step'),
    );
    let visible = typeof IntersectionObserver === 'undefined';
    let paused = false;

    const isHorizontalMode = () => el.classList.contains('og-timeline--horizontal') && innerWidth >= 768;

    const applyStep = (nextIdx) => {
      idx = ((nextIdx % rows.length) + rows.length) % rows.length;
      rows.forEach(({ item }, i) => {
        if (i === idx) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
        item.toggleAttribute('data-reached', i <= idx);
      });

      const listBox = el.getBoundingClientRect();
      const markerBox = rows[idx]?.marker?.getBoundingClientRect();
      let ratio = 1;
      if (idx < rows.length - 1 && markerBox && listBox.width > 0 && listBox.height > 0) {
        ratio = isHorizontalMode()
          ? (markerBox.left - listBox.left + markerBox.width / 2) / listBox.width
          : (markerBox.top - listBox.top + markerBox.height / 2) / listBox.height;
      }
      el.style.setProperty('--og-timeline-progress', Math.min(1, Math.max(0, ratio)).toFixed(4));
    };

    const updateFromScroll = () => {
      if (!el.isConnected) return;
      if (isHorizontalMode()) return;
      const box = el.getBoundingClientRect();
      if (box.height <= 0) return;
      const line = innerHeight * 0.55;
      const progress = Math.min(1, Math.max(0, (line - box.top) / box.height));
      el.style.setProperty('--og-timeline-progress', progress.toFixed(4));

      let activeIdx = 0;
      rows.forEach(({ item, marker }, i) => {
        const m = marker?.getBoundingClientRect();
        const reached = !!m && m.top + m.height / 2 <= line;
        item.toggleAttribute('data-reached', reached);
        if (reached) activeIdx = i;
      });
      idx = activeIdx;
      rows.forEach(({ item }, i) => {
        if (i === activeIdx) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
      });
    };

    if (isHorizontalMode()) applyStep(idx);
    else updateFromScroll();

    let observer = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visible = entry.isIntersecting;
          }
        },
        { threshold: 0.25 },
      );
      observer.observe(el);
    }

    let scrollFrame = 0;
    const onScrollOrResize = () => {
      if (!el.isConnected) {
        removeEventListener('scroll', onScrollOrResize);
        removeEventListener('resize', onScrollOrResize);
        return;
      }
      if (isHorizontalMode()) {
        applyStep(idx);
        return;
      }
      scrollFrame ||= requestAnimationFrame(() => {
        scrollFrame = 0;
        updateFromScroll();
      });
    };
    addEventListener('scroll', onScrollOrResize, { passive: true });
    addEventListener('resize', onScrollOrResize, { passive: true });

    const timer = setInterval(() => {
      if (!el.isConnected) {
        clearInterval(timer);
        observer?.disconnect();
        removeEventListener('scroll', onScrollOrResize);
        removeEventListener('resize', onScrollOrResize);
        return;
      }
      if (!isHorizontalMode() || !visible || paused) return;
      applyStep(idx + 1);
    }, intervalMs);

    el.addEventListener('pointerenter', () => {
      paused = true;
    });
    el.addEventListener('pointerleave', () => {
      if (!el.matches(':focus-within')) paused = false;
    });
    el.addEventListener('focusin', () => {
      paused = true;
    });
    el.addEventListener('focusout', (e) => {
      if (!e.relatedTarget || !el.contains(e.relatedTarget)) paused = false;
    });
    el.addEventListener('click', (e) => {
      const target = e.target instanceof Element ? e.target.closest('.og-timeline__item') : null;
      if (!target) return;
      const clickedIdx = rows.findIndex((r) => r.item === target);
      if (clickedIdx >= 0) applyStep(clickedIdx);
    });
  }
}

function queueTimelines() {
  timelineFrame ||= requestAnimationFrame(updateTimelines);
}

function updateTimelines() {
  timelineFrame = 0;
  // The "reading line" is the middle of the screen: what is above it has been passed.
  const line = innerHeight / 2;
  for (const [el, rows] of timelines) {
    if (!el.isConnected) {
      timelines.delete(el);
      continue;
    }
    const box = el.getBoundingClientRect();
    if (box.bottom < -200 || box.top > innerHeight + 200) continue; // far off screen
    const progress = Math.min(1, Math.max(0, (line - box.top) / box.height));
    el.style.setProperty('--og-timeline-progress', progress.toFixed(4));
    for (const { item, marker } of rows) {
      const m = marker?.getBoundingClientRect();
      item.toggleAttribute('data-reached', !!m && m.top + m.height / 2 <= line);
    }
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
  if (!link || !card) return;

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
  if (!region || !region.isConnected) {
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

  const origin = source ?? lastInteraction ?? document.activeElement;
  const rootEl = document.documentElement;
  const themeHost = origin instanceof Element ? origin.closest('[data-og-theme]') : null;
  const modeHost = origin instanceof Element ? origin.closest('[data-og-mode]') : null;
  const densityHost = origin instanceof Element ? origin.closest('[data-og-density]') : null;
  const scopedTheme = themeHost && themeHost !== rootEl ? themeHost.getAttribute('data-og-theme') : null;
  const scopedMode = modeHost && modeHost !== rootEl ? modeHost.getAttribute('data-og-mode') : null;

  const resolvedTheme = theme ?? scopedTheme;
  const resolvedMode = mode && mode !== 'auto' ? mode : scopedMode;
  if (resolvedTheme) toast.setAttribute('data-og-theme', resolvedTheme);
  if (resolvedMode) toast.setAttribute('data-og-mode', resolvedMode);
  if (densityHost && densityHost !== rootEl) {
    const d = densityHost.getAttribute('data-og-density');
    if (d) toast.setAttribute('data-og-density', d);
  }
  if (origin instanceof Element) {
    const accentHost = origin.closest('[style*="--og-accent"]');
    if (accentHost && accentHost !== rootEl) {
      const accent = accentHost.style.getPropertyValue('--og-accent');
      const contrast = accentHost.style.getPropertyValue('--og-accent-contrast');
      if (accent) toast.style.setProperty('--og-accent', accent);
      if (contrast) toast.style.setProperty('--og-accent-contrast', contrast);
    }
  }

  const titleEl = document.createElement('div');
  titleEl.className = 'og-toast__title';
  titleEl.textContent = title;
  toast.append(titleEl);

  if (description) {
    const desc = document.createElement('div');
    desc.className = 'og-toast__description';
    desc.textContent = description;
    toast.append(desc);
  }

  const close = document.createElement('button');
  close.className = 'og-toast__close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Dismiss');
  toast.append(close);

  let timer;
  const dismiss = () => {
    clearTimeout(timer);
    toast.setAttribute('data-leaving', '');
    const ms = parseFloat(getComputedStyle(toast).transitionDuration) * 1000 || 0;
    setTimeout(() => toast.remove(), ms + 20);
  };
  close.addEventListener('click', dismiss);

  // Pause while hovered or focused, so people can read it.
  const start = () => {
    if (duration > 0) timer = setTimeout(dismiss, duration);
  };
  toast.addEventListener('mouseenter', () => clearTimeout(timer));
  toast.addEventListener('mouseleave', start);
  toast.addEventListener('focusin', () => clearTimeout(timer));
  toast.addEventListener('focusout', start);

  toastRegion().append(toast);
  start();
  return dismiss;
}
