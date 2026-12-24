import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import './playground.css';
import { themes } from '@og-ui/tokens';
import { initOgUI, ogToast } from '@og-ui/core/og-ui.js';

initOgUI();
document.getElementById('indet').indeterminate = true;
document.querySelectorAll('[data-toast]').forEach((b) =>
  b.addEventListener('click', () =>
    b.dataset.toast === 'success'
      ? ogToast('Invoice sent', { variant: 'success', description: 'Acme Ltd will get it in a minute.' })
      : ogToast('Payment failed', { variant: 'danger', description: 'The card was declined. Try another one.' }),
  ),
);

// The prompt and the agent's steps, wired the way an app would.
const prompt = document.getElementById('demo-prompt');
prompt.addEventListener('submit', (e) => {
  e.preventDefault();
  prompt.dataset.sent = prompt.querySelector('textarea').value;
  prompt.reset();
  prompt.querySelector('.og-prompt__attachments').replaceChildren();
  prompt.setAttribute('data-busy', '');
});
prompt.addEventListener('og-stop', () => prompt.removeAttribute('data-busy'));
prompt.querySelector('[aria-label="Attach a file"]').addEventListener('click', () => {
  prompt.querySelector('.og-prompt__attachments').innerHTML =
    '<span class="og-chip"><span>deploy-log.txt</span><button type="button" class="og-chip__remove" aria-label="Remove deploy-log.txt"></button></span>';
});
prompt.addEventListener('click', (e) => {
  if (!e.target.closest('.og-chip__remove')) return;
  e.target.closest('.og-chip').remove();
  prompt.querySelector('textarea').focus();
});
document.querySelector('#demo-steps .og-steps__actions').addEventListener('click', (e) => {
  if (!e.target.closest('button')) return;
  const step = e.target.closest('.og-steps__item');
  const approved = e.target.textContent === 'Approve';
  step.dataset.status = approved ? 'running' : 'failed';
  step.querySelector('.og-steps__state').textContent = approved ? 'Running' : 'Declined';
});

const html = document.documentElement;
const $ = (s) => document.querySelector(s);

const themeSelect = $('#theme');
const accentInput = $('#accent');
const timing = $('#timing');

for (const t of themes) themeSelect.add(new Option(t.label, t.name));

const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem('og-pg') ?? '{}');
  } catch {
    return {};
  }
})();
const save = (patch) => {
  Object.assign(saved, patch);
  try {
    localStorage.setItem('og-pg', JSON.stringify(saved));
  } catch {}
};

/** Measure how long the browser takes to restyle and paint after a theme change. */
function timed(label, change) {
  const start = performance.now();
  change();
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      timing.textContent = `${label}: ${(performance.now() - start).toFixed(0)} ms`;
    }),
  );
}

function setTheme(name) {
  const t = themes.find((x) => x.name === name) ?? themes[0];
  timed('switch', () => html.setAttribute('data-og-theme', t.name));
  themeSelect.value = t.name;
  $('#theme-label').textContent = t.label;
  $('#theme-desc').textContent = t.description;
  save({ theme: t.name });
}

function setMode(mode) {
  timed('mode', () => {
    if (mode === 'auto') html.removeAttribute('data-og-mode');
    else html.setAttribute('data-og-mode', mode);
  });
  document.querySelectorAll('[data-mode]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
    b.classList.toggle('og-button--primary', b.dataset.mode === mode);
  });
  save({ mode });
}

function setAccent(value) {
  if (value) html.style.setProperty('--og-accent', value);
  else html.style.removeProperty('--og-accent');
  save({ accent: value ?? null });
}

function setBackdrop(value) {
  if (value === 'theme') html.removeAttribute('data-og-backdrop');
  else html.setAttribute('data-og-backdrop', value);
  $('#backdrop').value = value;
  save({ backdrop: value });
}

function setDensity(value) {
  html.setAttribute('data-og-density', value);
  document.querySelectorAll('[data-density]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.density === value));
    b.classList.toggle('og-button--primary', b.dataset.density === value);
  });
  save({ density: value });
}

const card = (i) => `
  <article class="og-card">
    <header class="og-card__header">
      <h3 class="og-card__title">Invoice #${1000 + i}</h3>
      <p class="og-card__description">Client ${String.fromCharCode(65 + (i % 26))} · due in ${(i % 28) + 1} days</p>
    </header>
    <input class="og-input" placeholder="Add a note" aria-label="Note for invoice ${1000 + i}" />
    <footer class="og-card__footer">
      <span class="og-badge og-badge--${['success', 'warning', 'danger', 'accent'][i % 4]}">${['Paid', 'Pending', 'Overdue', 'Draft'][i % 4]}</span>
      <button class="og-button og-button--primary og-button--sm">Send</button>
      <button class="og-button og-button--ghost og-button--sm">View</button>
    </footer>
  </article>`;

function setCount(n) {
  const grid = $('#grid');
  grid.innerHTML = Array.from({ length: n }, (_, i) => card(i)).join('');
  $('#count-label').textContent = n ? `${n} cards · ${n * 5} components` : 'off';
  save({ count: n });
}

themeSelect.addEventListener('change', (e) => setTheme(e.target.value));
document.querySelectorAll('[data-mode]').forEach((b) =>
  b.addEventListener('click', () => setMode(b.dataset.mode)),
);
accentInput.addEventListener('input', (e) => setAccent(e.target.value));
$('#accent-reset').addEventListener('click', () => setAccent(null));
$('#count').addEventListener('change', (e) => setCount(Number(e.target.value)));
$('#backdrop').addEventListener('change', (e) => setBackdrop(e.target.value));
document.querySelectorAll('[data-density]').forEach((b) =>
  b.addEventListener('click', () => setDensity(b.dataset.density)),
);

// Keyboard shortcut: [ and ] cycle themes.
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea, select')) return;
  const i = themes.findIndex((t) => t.name === html.dataset.ogTheme);
  if (e.key === ']') setTheme(themes[(i + 1) % themes.length].name);
  if (e.key === '[') setTheme(themes[(i - 1 + themes.length) % themes.length].name);
});

const params = new URLSearchParams(location.search);
setTheme(params.get('theme') ?? saved.theme ?? themes[0].name);
setMode(params.get('mode') ?? saved.mode ?? 'auto');
setBackdrop(params.get('backdrop') ?? saved.backdrop ?? 'theme');
setDensity(params.get('density') ?? saved.density ?? 'comfortable');
if (saved.accent) {
  accentInput.value = saved.accent;
  setAccent(saved.accent);
}
const count = Number(params.get('count') ?? saved.count ?? 200);
$('#count').value = String(count);
setCount(count);
