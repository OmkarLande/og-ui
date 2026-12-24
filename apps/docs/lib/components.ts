// One entry per component. The docs pages, the all-themes grid and /llms-full.txt all render
// from this file. `{id}` in HTML is replaced with a unique id per rendered copy.
// Keep this file pure TypeScript (no React/Next imports): packages/cli/scripts/build-registry.mjs imports it in Node.

export interface Variant {
  label: string;
  html: string;
  react: string;
}

export interface ComponentDoc {
  slug: string;
  title: string;
  group: 'Actions & display' | 'Forms' | 'Overlays' | 'Feedback' | 'Navigation & data' | 'AI & chat' | 'Motion & layout' | 'Site & pages';
  summary: string;
  variants: Variant[];
  react: string;
  keyboard: string[];
  /** Notes for screen readers and markup rules. */
  notes?: string[];
  /** CLI name when it differs from the slug. */
  install?: string;
  /** Layout density for the "In every theme" comparison grid. */
  tileLayout?: 'grid' | 'wide' | 'full';
  /** Optional compact HTML snippet for the "In every theme" grid. */
  tileHtml?: string;
}

const SVG_COPY =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5V3A1.5 1.5 0 0 0 9 1.5H3A1.5 1.5 0 0 0 1.5 3v6A1.5 1.5 0 0 0 3 10.5h.5"/></svg>';
const SVG_SETTINGS =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="2.2"/><path d="M8 1.5v1.4M8 13.1v1.4M1.5 8h1.4M13.1 8h1.4M3.4 3.4l1 1M11.6 11.6l1 1M12.6 3.4l-1 1M4.4 11.6l-1 1"/></svg>';
const SVG_CHEVRON_LEFT =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 12 6 8l4-4"/></svg>';
const SVG_CHEVRON_RIGHT =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 12 4-4-4-4"/></svg>';
const SVG_CHECK =
  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>';
const SVG_MENU =
  '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 5h12M3 9h12M3 13h12"/></svg>';
const SVG_FOLDER =
  '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5.5A1.5 1.5 0 0 1 4 4h3.5l1.5 1.75H16A1.5 1.5 0 0 1 17.5 7.25v7.25A1.5 1.5 0 0 1 16 16H4a1.5 1.5 0 0 1-1.5-1.5V5.5Z"/></svg>';
const SVG_PEN =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 13l.6-2.6L11 3l2 2-7.4 7.4L3 13z"/></svg>';
const SVG_BOX =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h10v8H3z"/></svg>';
const SVG_UNDO =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4 3 7l3 3M3 7h6.5a3 3 0 0 1 0 6H8"/></svg>';
const SVG_PLUS =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';
const SVG_RETRY =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.6h-2.6"/></svg>';
const SVG_INBOX =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9.5 4 3h8l2 6.5V13H2V9.5ZM2 9.5h3.5l1 1.5h3l1-1.5H14"/></svg>';
const SVG_CHAT =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3h11v8H7l-3 2.5V11H2.5V3Z"/></svg>';

export const components: ComponentDoc[] = [
  // Actions & display -------------------------------------------------------
  {
    slug: 'button',
    title: 'Button',
    group: 'Actions & display',
    summary: 'Triggers an action or form submission in primary, default, ghost, danger and loading states.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Variants',
        html: `<button type="button" class="og-button og-button--primary">Save changes</button>
<button type="button" class="og-button">Cancel</button>
<button type="button" class="og-button og-button--ghost">Skip</button>
<button type="button" class="og-button og-button--danger">Delete</button>`,
        react: `import { OgButton } from '@og-ui/react';

export function ButtonVariants() {
  return (
    <>
      <OgButton variant="primary">Save changes</OgButton>
      <OgButton>Cancel</OgButton>
      <OgButton variant="ghost">Skip</OgButton>
      <OgButton variant="danger">Delete</OgButton>
    </>
  );
}`,
      },
      {
        label: 'Sizes',
        html: `<button type="button" class="og-button og-button--primary og-button--sm">Small</button>
<button type="button" class="og-button og-button--primary">Medium</button>
<button type="button" class="og-button og-button--primary og-button--lg">Large</button>`,
        react: `import { OgButton } from '@og-ui/react';

export function ButtonSizes() {
  return (
    <>
      <OgButton variant="primary" size="sm">Small</OgButton>
      <OgButton variant="primary">Medium</OgButton>
      <OgButton variant="primary" size="lg">Large</OgButton>
    </>
  );
}`,
      },
      {
        label: 'Loading, icon and disabled',
        html: `<button type="button" class="og-button og-button--primary og-button--loading" aria-busy="true" disabled><span class="og-button__spinner" aria-hidden="true"></span>Saving…</button>
<button type="button" class="og-button og-button--icon" aria-label="Copy link">${SVG_COPY}</button>
<button type="button" class="og-button" disabled>Disabled</button>`,
        react: `import { OgButton } from '@og-ui/react';

export function ButtonStates() {
  return (
    <>
      <OgButton variant="primary" loading>Saving…</OgButton>
      <OgButton icon aria-label="Copy link">
        <CopyIcon />
      </OgButton>
      <OgButton disabled>Disabled</OgButton>
    </>
  );
}`,
      },
      {
        label: 'Shine CTA (hover it)',
        html: `<button type="button" class="og-button og-button--primary og-button--lg og-button--shine">Start free trial</button>`,
        react: `import { OgButton } from '@og-ui/react';

export function ButtonShine() {
  return (
    <OgButton variant="primary" size="lg" shine>
      Start free trial
    </OgButton>
  );
}`,
      },
    ],
    react: `import { OgButton } from '@og-ui/react';

<OgButton variant="primary">Save changes</OgButton>
<OgButton variant="ghost" size="sm">Skip</OgButton>
<OgButton variant="primary" loading>Deploying…</OgButton>
<OgButton variant="primary" shine>Start free trial</OgButton>`,
    keyboard: [
      'Tab focuses it; Enter and Space activate it (native <button>).',
      'Icon-only buttons must have an accessible aria-label.',
      'Loading buttons set aria-busy="true" and disabled while async work runs.',
    ],
  },
  {
    slug: 'badge',
    title: 'Badge',
    group: 'Actions & display',
    summary: 'Short status labels and tags, in status colours or the theme’s six palette colours.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Status',
        html: `<span class="og-badge og-badge--success">Paid</span>
<span class="og-badge og-badge--warning">Pending</span>
<span class="og-badge og-badge--danger">Overdue</span>
<span class="og-badge og-badge--accent">Draft</span>
<span class="og-badge og-badge--accent og-badge--solid">Pro</span>`,
        react: `import { OgBadge } from '@og-ui/react';

export function BadgeStatus() {
  return (
    <>
      <OgBadge variant="success">Paid</OgBadge>
      <OgBadge variant="warning">Pending</OgBadge>
      <OgBadge variant="danger">Overdue</OgBadge>
      <OgBadge variant="accent">Draft</OgBadge>
      <OgBadge variant="accent" solid>Pro</OgBadge>
    </>
  );
}`,
      },
      {
        label: 'Palette',
        html: `<span class="og-badge og-badge--1">Design</span>
<span class="og-badge og-badge--2">Marketing</span>
<span class="og-badge og-badge--3">Finance</span>
<span class="og-badge og-badge--4">Operations</span>
<span class="og-badge og-badge--5">Research</span>
<span class="og-badge og-badge--6">Support</span>`,
        react: `import { OgBadge } from '@og-ui/react';

export function BadgePalette() {
  return (
    <>
      <OgBadge variant={1}>Design</OgBadge>
      <OgBadge variant={2}>Marketing</OgBadge>
      <OgBadge variant={3}>Finance</OgBadge>
      <OgBadge variant={4}>Operations</OgBadge>
      <OgBadge variant={5}>Research</OgBadge>
      <OgBadge variant={6}>Support</OgBadge>
    </>
  );
}`,
      },
    ],
    react: `import { OgBadge } from '@og-ui/react';

<OgBadge variant="success">Paid</OgBadge>
<OgBadge variant={3}>Finance</OgBadge>
<OgBadge variant="accent" solid>Pro</OgBadge>`,
    keyboard: ['Not focusable. Don’t make a badge the only way to tell a state: say it in text too.'],
    notes: ['--solid is meant for --accent; other colours with --solid aren’t contrast-checked.'],
  },
  {
    slug: 'avatar',
    title: 'Avatar',
    group: 'Actions & display',
    summary: 'A photo or initials in a palette colour, in three sizes, and a stacked group.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Photos and sizes',
        html: `<span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Maya Chen" /></span>
<span class="og-avatar"><img src="/images/avatar-2.jpg" alt="Lucas Weber" /></span>
<span class="og-avatar og-avatar--lg"><img src="/images/avatar-3.jpg" alt="Elena Rossi" /></span>`,
        react: `import { OgAvatar } from '@og-ui/react';

export function AvatarSizes() {
  return (
    <>
      <OgAvatar name="Maya Chen" src="/images/avatar-1.jpg" size="sm" />
      <OgAvatar name="Lucas Weber" src="/images/avatar-2.jpg" />
      <OgAvatar name="Elena Rossi" src="/images/avatar-3.jpg" size="lg" />
    </>
  );
}`,
      },
      {
        label: 'Initials fallback',
        html: `<span class="og-avatar og-avatar--sm og-avatar--1" role="img" aria-label="Maya Chen">MC</span>
<span class="og-avatar og-avatar--2" role="img" aria-label="Lucas Weber">LW</span>
<span class="og-avatar og-avatar--lg og-avatar--3" role="img" aria-label="Jordan Brooks">JB</span>`,
        react: `import { OgAvatar } from '@og-ui/react';

export function AvatarInitials() {
  return (
    <>
      <OgAvatar name="Maya Chen" color={1} size="sm" />
      <OgAvatar name="Lucas Weber" color={2} />
      <OgAvatar name="Jordan Brooks" color={3} size="lg" />
    </>
  );
}`,
      },
      {
        label: 'Stacked group',
        html: `<div class="og-avatar-group">
  <span class="og-avatar"><img src="/images/avatar-1.jpg" alt="Maya Chen" /></span>
  <span class="og-avatar"><img src="/images/avatar-2.jpg" alt="Lucas Weber" /></span>
  <span class="og-avatar"><img src="/images/avatar-3.jpg" alt="Elena Rossi" /></span>
  <span class="og-avatar"><img src="/images/avatar-4.jpg" alt="Noah Kim" /></span>
  <span class="og-avatar og-avatar--5" role="img" aria-label="8 more teammates">+8</span>
</div>`,
        react: `import { OgAvatar, OgAvatarGroup } from '@og-ui/react';

export function AvatarStack() {
  return (
    <OgAvatarGroup>
      <OgAvatar name="Maya Chen" src="/images/avatar-1.jpg" />
      <OgAvatar name="Lucas Weber" src="/images/avatar-2.jpg" />
      <OgAvatar name="Elena Rossi" src="/images/avatar-3.jpg" />
      <OgAvatar name="Noah Kim" src="/images/avatar-4.jpg" />
      <OgAvatar name="8 more teammates" color={5}>+8</OgAvatar>
    </OgAvatarGroup>
  );
}`,
      },
    ],
    react: `import { OgAvatar, OgAvatarGroup } from '@og-ui/react';

<OgAvatar name="Lucas Weber" src="/images/avatar-2.jpg" />
<OgAvatar name="Maya Chen" src="/images/avatar-1.jpg" size="lg" />
<OgAvatar name="Jordan Brooks" color={3} />`,
    keyboard: ['Not focusable. Initials avatars carry role="img" and the full name as aria-label; photos use alt.'],
  },
  {
    slug: 'card',
    title: 'Card',
    group: 'Actions & display',
    summary: 'The raised surface for grouped content, with media, header, body and footer slots and six palette tints.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Editorial media card',
        html: `<article class="og-card" style="max-width: 24rem">
  <img class="og-card__media" src="/images/hero-mountain.jpg" alt="Nordic alpine ridge under twilight aurora" />
  <header class="og-card__header">
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem">
      <span class="og-badge og-badge--accent">Case study</span>
      <span style="font-size: 0.75rem; color: var(--og-color-text-muted)">5 min read</span>
    </div>
    <h3 class="og-card__title">Designing multi-surface tokens</h3>
    <p class="og-card__description">How one semantic contract powers seven distinct visual languages without rewriting markup.</p>
  </header>
  <footer class="og-card__footer" style="justify-content: space-between">
    <span style="display: inline-flex; align-items: center; gap: 0.5rem">
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Maya Chen" /></span>
      <span style="font-size: 0.8125rem; font-weight: var(--og-font-weight-strong)">Maya Chen</span>
    </span>
    <button type="button" class="og-button og-button--primary og-button--sm">Read story</button>
  </footer>
</article>`,
        react: `import { OgAvatar, OgBadge, OgButton, OgCard } from '@og-ui/react';

export function EditorialCard() {
  return (
    <OgCard
      style={{ maxWidth: '24rem' }}
      media={<img className="og-card__media" src="/images/hero-mountain.jpg" alt="Nordic alpine ridge" />}
      title="Designing multi-surface tokens"
      description="How one semantic contract powers seven distinct visual languages."
      footer={
        <>
          <OgAvatar name="Maya Chen" src="/images/avatar-1.jpg" size="sm" />
          <OgButton variant="primary" size="sm">Read story</OgButton>
        </>
      }
    >
      <OgBadge variant="accent">Case study</OgBadge>
    </OgCard>
  );
}`,
      },
      {
        label: 'Invoice card',
        html: `<article class="og-card" style="max-width: 22rem">
  <header class="og-card__header">
    <h3 class="og-card__title">Invoice #1042</h3>
    <p class="og-card__description">Northwind Co · due in 12 days</p>
  </header>
  <div class="og-card__body">$4,200 for design system architecture and token delivery.</div>
  <footer class="og-card__footer" style="justify-content: space-between">
    <span class="og-badge og-badge--warning">Pending</span>
    <button type="button" class="og-button og-button--primary og-button--sm">Send invoice</button>
  </footer>
</article>`,
        react: `import { OgBadge, OgButton, OgCard } from '@og-ui/react';

export function InvoiceCard() {
  return (
    <OgCard
      style={{ maxWidth: '22rem' }}
      title="Invoice #1042"
      description="Northwind Co · due in 12 days"
      footer={
        <>
          <OgBadge variant="warning">Pending</OgBadge>
          <OgButton variant="primary" size="sm">Send invoice</OgButton>
        </>
      }
    >
      $4,200 for design system architecture and token delivery.
    </OgCard>
  );
}`,
      },
      {
        label: 'Tints',
        html: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 1rem; width: 100%">
  <article class="og-card og-card--tint-1"><h3 class="og-card__title">Roadmap</h3><p class="og-card__description">12 open items</p></article>
  <article class="og-card og-card--tint-3"><h3 class="og-card__title">Revenue</h3><p class="og-card__description">Up 18% this month</p></article>
  <article class="og-card og-card--tint-5"><h3 class="og-card__title">Uptime</h3><p class="og-card__description">99.98% across EU</p></article>
</div>`,
        react: `import { OgCard } from '@og-ui/react';

export function TintedCards() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(11rem, 1fr))', gap: '1rem', width: '100%' }}>
      <OgCard tint={1} title="Roadmap" description="12 open items" />
      <OgCard tint={3} title="Revenue" description="Up 18% this month" />
      <OgCard tint={5} title="Uptime" description="99.98% across EU" />
    </div>
  );
}`,
      },
    ],
    tileHtml: `<article class="og-card" style="width: 100%">
  <img class="og-card__media" src="/images/hero-mountain.jpg" alt="Nordic alpine ridge under twilight aurora" />
  <header class="og-card__header">
    <h3 class="og-card__title">Nordic Field Report</h3>
    <p class="og-card__description">Multi-surface tokens across seven themes.</p>
  </header>
  <footer class="og-card__footer" style="justify-content: space-between">
    <span class="og-badge og-badge--accent">Featured</span>
    <button type="button" class="og-button og-button--primary og-button--sm">Explore</button>
  </footer>
</article>`,
    react: `import { OgCard, OgButton } from '@og-ui/react';

<OgCard
  title="Designing multi-surface tokens"
  description="One semantic contract, seven visual languages."
  footer={<OgButton variant="primary" size="sm">Read story</OgButton>}
>
  <img className="og-card__media" src="/images/hero-mountain.jpg" alt="Alpine ridge" />
</OgCard>`,
    keyboard: ['Not focusable itself; Tab moves through the controls inside.'],
  },
  {
    slug: 'surface',
    title: 'Surface',
    group: 'Actions & display',
    summary: 'The three materials every theme defines: raised, inset and overlay. Build custom panels on top of them.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Materials',
        html: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 1rem; width: 100%">
  <div class="og-surface" style="padding: 1rem 1.25rem; border-radius: var(--og-radius-lg)">
    <strong style="display: block; font-size: 0.875rem">Raised</strong>
    <span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Cards and primary containers</span>
  </div>
  <div class="og-surface og-surface--inset" style="padding: 1rem 1.25rem; border-radius: var(--og-radius-lg)">
    <strong style="display: block; font-size: 0.875rem">Inset</strong>
    <span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Wells, inputs and code tracks</span>
  </div>
  <div class="og-surface og-surface--overlay" style="padding: 1rem 1.25rem; border-radius: var(--og-radius-lg)">
    <strong style="display: block; font-size: 0.875rem">Overlay</strong>
    <span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Popovers, menus and dialogs</span>
  </div>
</div>`,
        react: `import { OgSurface } from '@og-ui/react';

export function SurfaceMaterials() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(11rem, 1fr))', gap: '1rem', width: '100%' }}>
      <OgSurface style={{ padding: '1rem 1.25rem', borderRadius: 'var(--og-radius-lg)' }}>
        Raised
      </OgSurface>
      <OgSurface variant="inset" style={{ padding: '1rem 1.25rem', borderRadius: 'var(--og-radius-lg)' }}>
        Inset
      </OgSurface>
      <OgSurface variant="overlay" style={{ padding: '1rem 1.25rem', borderRadius: 'var(--og-radius-lg)' }}>
        Overlay
      </OgSurface>
    </div>
  );
}`,
      },
    ],
    react: `import { OgSurface } from '@og-ui/react';

<OgSurface variant="inset">Custom inset container</OgSurface>`,
    keyboard: ['Presentational only.'],
  },
  {
    slug: 'kbd',
    title: 'Kbd',
    group: 'Actions & display',
    summary: 'Keyboard keys for shortcuts in help text, menus and command palettes.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Shortcut',
        html: `<p style="margin: 0">Search the docs with <kbd class="og-kbd">Ctrl</kbd> <kbd class="og-kbd">K</kbd>, close with <kbd class="og-kbd">Esc</kbd>.</p>`,
        react: `import { OgKbd } from '@og-ui/react';

export function ShortcutHint() {
  return (
    <p style={{ margin: 0 }}>
      Search the docs with <OgKbd>Ctrl</OgKbd> <OgKbd>K</OgKbd>, close with <OgKbd>Esc</OgKbd>.
    </p>
  );
}`,
      },
    ],
    react: `import { OgKbd } from '@og-ui/react';

<OgKbd>Ctrl</OgKbd> <OgKbd>K</OgKbd>`,
    keyboard: ['A native <kbd>: screen readers read the key name. Write keys as they are printed on the keyboard (Ctrl, Shift, Esc).'],
  },
  {
    slug: 'status',
    title: 'Status',
    group: 'Actions & display',
    summary: 'Live status dot with optional pulsing indicator and semantic pill surface.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Dots and pills',
        html: `<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem">
  <span class="og-status og-status--success og-status--pulse"><span class="og-status__dot" aria-hidden="true"></span><span class="og-status__label">Healthy</span></span>
  <span class="og-status og-status--warning"><span class="og-status__dot" aria-hidden="true"></span><span class="og-status__label">Building</span></span>
  <span class="og-status og-status--danger og-status--pill"><span class="og-status__dot" aria-hidden="true"></span><span class="og-status__label">Degraded</span></span>
  <span class="og-status og-status--accent og-status--pill"><span class="og-status__dot" aria-hidden="true"></span><span class="og-status__label">Edge Active</span></span>
</div>`,
        react: `import { OgStatus } from '@og-ui/react';

export function StatusIndicators() {
  return (
    <>
      <OgStatus variant="success" pulse>Healthy</OgStatus>
      <OgStatus variant="warning">Building</OgStatus>
      <OgStatus variant="danger" pill>Degraded</OgStatus>
      <OgStatus variant="accent" pill>Edge Active</OgStatus>
    </>
  );
}`,
      },
    ],
    react: `import { OgStatus } from '@og-ui/react';

<OgStatus variant="success" pulse>Healthy</OgStatus>
<OgStatus variant="danger" pill>Degraded</OgStatus>`,
    keyboard: ['Not focusable. Always pair the dot with visible label text rather than relying on colour alone.'],
  },
  {
    slug: 'stat',
    title: 'Stat',
    group: 'Actions & display',
    summary: 'Animated KPI metric tile built on raised surfaces and Number ticker, with optional trend delta and palette tint.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Animated metrics',
        html: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 0.75rem; width: 100%">
  <article class="og-stat">
    <div class="og-stat__head"><span class="og-stat__label">Deployments</span></div>
    <div class="og-stat__value"><span class="og-ticker" data-og-ticker>1,284</span></div>
    <div class="og-stat__meta"><span class="og-stat__delta og-stat__delta--up">+18%</span><span>last 7 days</span></div>
  </article>
  <article class="og-stat og-stat--tint-3">
    <div class="og-stat__head"><span class="og-stat__label">Cluster uptime</span></div>
    <div class="og-stat__value"><span class="og-ticker" data-og-ticker>99.98%</span></div>
    <div class="og-stat__meta"><span>Across 4 regions</span></div>
  </article>
</div>`,
        react: `import { OgStat } from '@og-ui/react';

export function StatGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))', gap: '0.75rem', width: '100%' }}>
      <OgStat label="Deployments" value="1,284" delta="+18%" trend="up" meta="last 7 days" />
      <OgStat label="Cluster uptime" value="99.98%" tint={3} meta="Across 4 regions" />
    </div>
  );
}`,
      },
    ],
    react: `import { OgStat } from '@og-ui/react';

<OgStat label="Deployments" value="1,284" delta="+18%" trend="up" meta="last 7 days" />
<OgStat label="Cluster uptime" value="99.98%" tint={3} meta="Across 4 regions" />`,
    keyboard: ['Static cards are non-interactive; pass href on OgStat to render an accessible link card.'],
    notes: ['OgStat always animates numeric values via og-ticker and respects prefers-reduced-motion.'],
  },
  {
    slug: 'chip',
    title: 'Chip',
    group: 'Actions & display',
    summary: 'Compact entity tags, filters and removable tokens in semantic or palette tints.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Interactive and tinted',
        html: `<div style="display: flex; flex-wrap: wrap; gap: 0.5rem">
  <a class="og-chip og-chip--1" href="#"><span class="og-chip__dot" aria-hidden="true"></span><span>web-app</span><span class="og-chip__count">3</span></a>
  <a class="og-chip og-chip--3" href="#"><span class="og-chip__dot" aria-hidden="true"></span><span>postgres-prod</span></a>
  <button type="button" class="og-chip og-chip--active">Active filter</button>
  <span class="og-chip og-chip--accent"><span>v1.4.0</span><button type="button" class="og-chip__remove" aria-label="Remove v1.4.0"></button></span>
</div>`,
        react: `import { OgChip } from '@og-ui/react';

export function ChipGroup() {
  return (
    <>
      <OgChip variant={1} dot count={3} href="#/services/web-app">web-app</OgChip>
      <OgChip variant={3} dot href="#/services/postgres">postgres-prod</OgChip>
      <OgChip active onClick={() => {}}>Active filter</OgChip>
      <OgChip variant="accent" onRemove={() => {}}>v1.4.0</OgChip>
    </>
  );
}`,
      },
    ],
    react: `import { OgChip } from '@og-ui/react';

<OgChip variant={1} dot count={3} href="#/services/web-app">web-app</OgChip>
<OgChip active onClick={() => {}}>Active filter</OgChip>
<OgChip variant="accent" onRemove={() => {}}>v1.4.0</OgChip>`,
    keyboard: ['Use <a> or <button> for interactive chips; give __remove buttons a descriptive aria-label.'],
  },
  {
    slug: 'code-block',
    title: 'Code block',
    group: 'Actions & display',
    summary: 'Inset monospace panel for commands, snippets and logs with a built-in copy button.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Command snippet',
        html: `<div class="og-code-block" style="width: 100%; max-width: 28rem">
  <header class="og-code-block__header">
    <span class="og-code-block__title">Container deploy</span>
    <span class="og-code-block__lang">bash</span>
    <button type="button" class="og-code-block__copy" data-og-copy>Copy</button>
  </header>
  <pre class="og-code-block__pre"><code>docker run -d -p 8080:8080 ghcr.io/acme/worker:2.4</code></pre>
</div>`,
        react: `import { OgCodeBlock } from '@og-ui/react';

export function DeploySnippet() {
  return (
    <OgCodeBlock
      title="Container deploy"
      language="bash"
      code="docker run -d -p 8080:8080 ghcr.io/acme/worker:2.4"
    />
  );
}`,
      },
    ],
    react: `import { OgCodeBlock } from '@og-ui/react';

<OgCodeBlock title="Container deploy" language="bash" code="docker run -d -p 8080:8080 ghcr.io/acme/worker:2.4" />`,
    keyboard: ['Tab focuses the copy button; Enter or Space copies the snippet and toggles data-copied.'],
  },

  {
    slug: 'toolbar',
    title: 'Toolbar',
    group: 'Actions & display',
    summary: 'A floating strip of icon buttons and toggles, across or down.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Toolbar',
        html: `<div class="og-toolbar" role="toolbar" aria-label="Drawing tools">
  <button type="button" class="og-button og-button--ghost og-button--icon" aria-pressed="true" aria-label="Draw">${SVG_PEN}</button>
  <button type="button" class="og-button og-button--ghost og-button--icon" aria-pressed="false" aria-label="Rectangle">${SVG_BOX}</button>
  <span class="og-toolbar__separator" role="separator"></span>
  <button type="button" class="og-button og-button--ghost og-button--icon" aria-label="Undo">${SVG_UNDO}</button>
</div>`,
        react: `import { OgButton, OgToolbar, OgToolbarSeparator } from '@og-ui/react';

<OgToolbar label="Drawing tools" vertical>
  <OgButton variant="ghost" icon aria-pressed={tool === 'draw'} aria-label="Draw"><PenIcon /></OgButton>
  <OgToolbarSeparator />
  <OgButton variant="ghost" icon aria-label="Undo"><UndoIcon /></OgButton>
</OgToolbar>`,
      },
    ],
    react: `import { OgButton, OgToolbar, OgToolbarSeparator } from '@og-ui/react';

<OgToolbar label="Drawing tools" vertical>
  <OgButton variant="ghost" icon aria-pressed={tool === 'draw'} aria-label="Draw"><PenIcon /></OgButton>
  <OgToolbarSeparator />
  <OgButton variant="ghost" icon aria-label="Undo"><UndoIcon /></OgButton>
</OgToolbar>`,
    keyboard: ['One Tab stop: arrow keys move between controls (up and down when vertical), Home and End jump to the ends.'],
    notes: ['Set aria-pressed on toggles; it also fills the button. Add aria-orientation="vertical" for a column.'],
  },
  // Forms --------------------------------------------------------------------
  {
    slug: 'input',
    title: 'Input',
    group: 'Forms',
    summary: 'Text fields and textareas with a visible label, required mark, hint, read-only and invalid states.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Field',
        html: `<label class="og-field" style="width: 100%; max-width: 22rem">
  <span class="og-label og-label--required">Work email</span>
  <input class="og-input" type="email" required placeholder="maya@acme.dev" />
  <span class="og-hint">We never share your email with third parties.</span>
</label>`,
        react: `import { OgInput } from '@og-ui/react';

export function EmailField() {
  return (
    <OgInput
      label="Work email"
      type="email"
      required
      placeholder="maya@acme.dev"
      hint="We never share your email with third parties."
    />
  );
}`,
      },
      {
        label: 'Invalid, read-only and multiline',
        html: `<div style="display: grid; gap: 1rem; width: 100%; max-width: 22rem">
  <label class="og-field">
    <span class="og-label">Organization</span>
    <input class="og-input" aria-invalid="true" aria-describedby="{id}-err" value="?" />
    <span class="og-hint og-hint--error" id="{id}-err">Enter a valid organization name.</span>
  </label>
  <label class="og-field">
    <span class="og-label">Workspace ID</span>
    <input class="og-input" readonly value="ws_01j9k8m2" />
  </label>
  <label class="og-field">
    <span class="og-label">Project brief</span>
    <textarea class="og-input og-input--multiline" placeholder="Describe your design system goals…"></textarea>
  </label>
</div>`,
        react: `import { OgInput, OgTextarea } from '@og-ui/react';

export function InputStates() {
  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '22rem' }}>
      <OgInput label="Organization" defaultValue="?" error="Enter a valid organization name." />
      <OgInput label="Workspace ID" readOnly defaultValue="ws_01j9k8m2" />
      <OgTextarea label="Project brief" placeholder="Describe your design system goals…" />
    </div>
  );
}`,
      },
    ],
    react: `import { OgInput, OgTextarea } from '@og-ui/react';

<OgInput label="Work email" type="email" required hint="We never share it." />
<OgInput label="Organization" error="Enter a valid organization name." />
<OgTextarea label="Project brief" placeholder="Describe your goals…" />`,
    keyboard: ['Native input: Tab to focus, typing as usual.'],
    notes: ['OgInput automatically links error or hint text with aria-describedby so screen readers announce it with the field.'],
  },
  {
    slug: 'select',
    title: 'Select',
    group: 'Forms',
    summary: 'A styled native <select>: keyboard, mobile pickers and screen readers work for free.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Select',
        html: `<label class="og-field" style="width: 100%; max-width: 16rem">
  <span class="og-label">Billing plan</span>
  <span class="og-select"><select><option value="free">Starter</option><option value="pro" selected>Pro</option><option value="team">Enterprise</option></select></span>
</label>`,
        react: `import { OgSelect } from '@og-ui/react';

export function PlanSelect() {
  return (
    <OgSelect label="Billing plan" defaultValue="pro">
      <option value="free">Starter</option>
      <option value="pro">Pro</option>
      <option value="team">Enterprise</option>
    </OgSelect>
  );
}`,
      },
    ],
    react: `import { OgSelect } from '@og-ui/react';

<OgSelect label="Billing plan" defaultValue="pro">
  <option value="free">Starter</option>
  <option value="pro">Pro</option>
</OgSelect>`,
    keyboard: ['Tab focuses; arrow keys change the value; Alt+Down (Windows) or Space opens the list.'],
  },
  {
    slug: 'checkbox',
    title: 'Checkbox and radio',
    group: 'Forms',
    summary: 'Native checkboxes and radios, restyled, including the indeterminate state and radio groups.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Checkboxes',
        html: `<div style="display: grid; gap: 0.625rem">
  <label class="og-check"><input type="checkbox" class="og-checkbox" checked /> Email me receipts</label>
  <label class="og-check"><input type="checkbox" class="og-checkbox" /> Weekly digest</label>
  <label class="og-check"><input type="checkbox" class="og-checkbox" disabled /> Read-only policy</label>
</div>`,
        react: `import { OgCheckbox } from '@og-ui/react';

export function NotificationCheckboxes() {
  return (
    <div style={{ display: 'grid', gap: '0.625rem' }}>
      <OgCheckbox label="Email me receipts" defaultChecked />
      <OgCheckbox label="Weekly digest" />
      <OgCheckbox label="Read-only policy" disabled />
    </div>
  );
}`,
      },
      {
        label: 'Radio group',
        html: `<fieldset class="og-radio-group og-radio-group--row">
  <legend class="og-label">Billing cycle</legend>
  <label class="og-check"><input type="radio" name="{id}" class="og-radio" checked /> Monthly</label>
  <label class="og-check"><input type="radio" name="{id}" class="og-radio" /> Yearly</label>
</fieldset>`,
        react: `import { OgRadio, OgRadioGroup } from '@og-ui/react';

export function BillingCycle() {
  return (
    <OgRadioGroup legend="Billing cycle" row>
      <OgRadio name="billing" label="Monthly" defaultChecked />
      <OgRadio name="billing" label="Yearly" />
    </OgRadioGroup>
  );
}`,
      },
    ],
    react: `import { OgCheckbox, OgRadio, OgRadioGroup } from '@og-ui/react';

<OgCheckbox label="Email me receipts" defaultChecked />
<OgCheckbox label="Select all" indeterminate />`,
    keyboard: ['Space toggles a checkbox.', 'A radio group is one Tab stop; arrow keys move and select within it.'],
    notes: ['Group radios in a fieldset with a legend so the group name is announced.'],
  },
  {
    slug: 'switch',
    title: 'Switch',
    group: 'Forms',
    summary: 'An on/off setting that applies at once: a checkbox with role="switch".',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Switch',
        html: `<div style="display: grid; gap: 0.75rem">
  <label class="og-check"><input type="checkbox" role="switch" class="og-switch" checked /> Release alerts</label>
  <label class="og-check"><input type="checkbox" role="switch" class="og-switch" /> Compact sidebar</label>
</div>`,
        react: `import { OgSwitch } from '@og-ui/react';

export function PreferencesSwitches() {
  return (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      <OgSwitch label="Release alerts" defaultChecked />
      <OgSwitch label="Compact sidebar" />
    </div>
  );
}`,
      },
    ],
    react: `import { OgSwitch } from '@og-ui/react';

<OgSwitch label="Release alerts" defaultChecked />`,
    keyboard: ['Space toggles. Screen readers announce “switch, on/off”.'],
  },
  {
    slug: 'slider',
    title: 'Slider',
    group: 'Forms',
    summary: 'A native range input whose filled track follows the thumb.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Slider',
        html: `<div style="display: grid; gap: 1rem; width: 100%; max-width: 22rem">
  <label class="og-field">
    <span class="og-label">Output gain</span>
    <input type="range" class="og-slider" min="0" max="100" value="62" />
  </label>
  <label class="og-field">
    <span class="og-label">Surface blur intensity</span>
    <input type="range" class="og-slider" min="0" max="100" value="35" />
  </label>
</div>`,
        react: `import { OgSlider } from '@og-ui/react';

export function AudioSliders() {
  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '22rem' }}>
      <OgSlider label="Output gain" defaultValue={62} />
      <OgSlider label="Surface blur intensity" defaultValue={35} />
    </div>
  );
}`,
      },
    ],
    react: `import { OgSlider } from '@og-ui/react';

<OgSlider label="Output gain" defaultValue={62} />`,
    keyboard: ['Arrow keys step by 1; Page Up/Down by 10%; Home and End jump to the ends.'],
    notes: ['Add aria-valuetext when the number needs a unit (“62 percent”).', 'og-ui.js keeps the fill in sync while dragging.'],
  },
  {
    slug: 'swatches',
    title: 'Swatches',
    group: 'Forms',
    summary: 'Pick one colour from a short list, as native radio buttons.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Swatches',
        html: `<div class="og-swatches" role="radiogroup" aria-label="Board colour">
  <input type="radio" class="og-swatches__item" name="{id}" aria-label="Slate" style="--og-swatch: #1f2a24" checked />
  <input type="radio" class="og-swatches__item" name="{id}" aria-label="Navy" style="--og-swatch: #1c2740" />
  <input type="radio" class="og-swatches__item" name="{id}" aria-label="White" style="--og-swatch: #ffffff" />
</div>`,
        react: `import { OgSwatches } from '@og-ui/react';

<OgSwatches
  label="Board colour"
  defaultValue="#1f2a24"
  options={[
    { value: '#1f2a24', label: 'Slate' },
    { value: '#1c2740', label: 'Navy' },
    { value: '#ffffff', label: 'White' },
  ]}
/>`,
      },
    ],
    react: `import { OgSwatches } from '@og-ui/react';

<OgSwatches
  label="Board colour"
  defaultValue="#1f2a24"
  options={[
    { value: '#1f2a24', label: 'Slate' },
    { value: '#1c2740', label: 'Navy' },
    { value: '#ffffff', label: 'White' },
  ]}
/>`,
    keyboard: ['Tab reaches the chosen colour; arrow keys change it (native radios).'],
    notes: ['Name every colour in aria-label: a colour alone says nothing to a screen reader.'],
  },
  {
    slug: 'copy-field',
    title: 'Copy field',
    group: 'Forms',
    summary: 'Copyable monospace value or secret token field with optional reveal toggle.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Public and secret fields',
        html: `<div style="display: grid; gap: 0.75rem; width: 100%; max-width: 26rem">
  <div class="og-copy-field">
    <code class="og-copy-field__value">https://api.acme.dev/v2/mcp</code>
    <div class="og-copy-field__actions">
      <button type="button" class="og-copy-field__button" data-og-copy aria-label="Copy endpoint URL">Copy</button>
    </div>
  </div>
  <div class="og-copy-field og-copy-field--secret" data-masked>
    <code class="og-copy-field__value">whsec_live_9f8a7c6b5d4e</code>
    <div class="og-copy-field__actions">
      <button type="button" class="og-copy-field__button" data-og-reveal aria-label="Reveal webhook secret" aria-pressed="false"></button>
      <button type="button" class="og-copy-field__button" data-og-copy aria-label="Copy webhook secret">Copy</button>
    </div>
  </div>
</div>`,
        react: `import { OgCopyField } from '@og-ui/react';

export function ApiCredentials() {
  return (
    <div style={{ display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '26rem' }}>
      <OgCopyField label="API Endpoint" value="https://api.acme.dev/v2/mcp" />
      <OgCopyField label="Webhook secret" value="whsec_live_9f8a7c6b5d4e" secret />
    </div>
  );
}`,
      },
    ],
    react: `import { OgCopyField } from '@og-ui/react';

<OgCopyField label="API Endpoint" value="https://api.acme.dev/v2/mcp" />
<OgCopyField label="Webhook secret" value="whsec_live_9f8a7c6b5d4e" secret />`,
    keyboard: ['Tab moves between Reveal and Copy buttons; Enter or Space activates them. Reveal updates aria-pressed.'],
  },
  {
    slug: 'dropzone',
    title: 'Dropzone',
    group: 'Forms',
    summary: 'Drag-and-drop file upload zone wrapping a native <input type="file">.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Upload dropzone',
        html: `<label class="og-dropzone" data-og-dropzone style="width: 100%; max-width: 26rem">
  <input type="file" class="og-dropzone__input" multiple />
  <span class="og-dropzone__icon" aria-hidden="true">${SVG_FOLDER}</span>
  <span class="og-dropzone__title">Drop files here or click to browse</span>
  <span class="og-dropzone__description">Upload builds, archives or assets up to 100 MB</span>
</label>`,
        react: `import { OgDropzone } from '@og-ui/react';

export function AssetDropzone() {
  return (
    <OgDropzone
      title="Drop files here or click to browse"
      description="Upload builds, archives or assets up to 100 MB"
      multiple
      onFiles={(files) => console.log(files)}
    />
  );
}`,
      },
    ],
    react: `import { OgDropzone } from '@og-ui/react';

<OgDropzone
  title="Drop files here or click to browse"
  description="Upload builds, archives or assets up to 100 MB"
  multiple
  onFiles={(files) => console.log(files)}
/>`,
    keyboard: ['Tab focuses the hidden native file input and lights the dashed container focus ring; Enter or Space opens the picker.'],
  },

  {
    slug: 'range',
    title: 'Range',
    group: 'Forms',
    summary: 'Two handles pick a low and a high value, with an optional histogram above.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'With a histogram',
        html: `<div class="og-field" style="width: 100%; max-width: 22rem">
  <span class="og-label" id="{id}-label">Price per night</span>
  <div class="og-range" role="group" aria-labelledby="{id}-label" style="--_from: 0.2; --_to: 0.7">
    <div class="og-range__histogram" aria-hidden="true">
      <span class="og-range__bar" style="height: 14%"></span>
      <span class="og-range__bar" style="height: 30%"></span>
      <span class="og-range__bar" style="height: 52%" data-in-range></span>
      <span class="og-range__bar" style="height: 80%" data-in-range></span>
      <span class="og-range__bar" style="height: 100%" data-in-range></span>
      <span class="og-range__bar" style="height: 86%" data-in-range></span>
      <span class="og-range__bar" style="height: 58%" data-in-range></span>
      <span class="og-range__bar" style="height: 34%"></span>
      <span class="og-range__bar" style="height: 18%"></span>
      <span class="og-range__bar" style="height: 10%"></span>
    </div>
    <input type="range" class="og-range__input" min="0" max="500" step="10" value="100" aria-label="Minimum price" />
    <input type="range" class="og-range__input" min="0" max="500" step="10" value="350" aria-label="Maximum price" />
    <div class="og-range__values" aria-hidden="true">
      <span>$<span data-og-range-value>100</span></span>
      <span>$<span data-og-range-value>350</span></span>
    </div>
  </div>
</div>`,
        react: `import { OgRange } from '@og-ui/react';

<OgRange
  label="Price per night"
  min={0}
  max={500}
  step={10}
  defaultValue={[100, 350]}
  histogram={[14, 30, 52, 80, 100, 86, 58, 34, 18, 10]}
  formatValue={(n) => '$' + n}
  minLabel="Minimum price"
  maxLabel="Maximum price"
/>`,
      },
      {
        label: 'Without',
        html: `<div class="og-field" style="width: 100%; max-width: 22rem">
  <span class="og-label" id="{id}-label">Year built</span>
  <div class="og-range" role="group" aria-labelledby="{id}-label" style="--_from: 0.4; --_to: 0.8">
    <input type="range" class="og-range__input" min="1950" max="2025" step="1" value="1980" aria-label="Earliest year" />
    <input type="range" class="og-range__input" min="1950" max="2025" step="1" value="2010" aria-label="Latest year" />
    <div class="og-range__values" aria-hidden="true">
      <span><span data-og-range-value>1980</span></span>
      <span><span data-og-range-value>2010</span></span>
    </div>
  </div>
</div>`,
        react: `import { OgRange } from '@og-ui/react';

<OgRange label="Year built" min={1950} max={2025} defaultValue={[1980, 2010]} minLabel="Earliest year" maxLabel="Latest year" />`,
      },
    ],
    react: `import { useState } from 'react';
import { OgRange } from '@og-ui/react';

export function PriceFilter({ counts }: { counts: number[] }) {
  const [price, setPrice] = useState<[number, number]>([100, 350]);
  return (
    <OgRange
      label="Price per night"
      max={500}
      step={10}
      value={price}
      onValueChange={setPrice}
      histogram={counts}
      formatValue={(n) => '$' + n}
      minLabel="Minimum price"
      maxLabel="Maximum price"
    />
  );
}`,
    keyboard: [
      'Each handle is its own Tab stop. Arrow keys move it by one step, Page Up and Page Down by more, Home and End as far as it can go.',
      'A handle stops at the other one; they can’t cross.',
    ],
    notes: [
      'Two native range inputs: give both the same min, max and step, and name each one in aria-label. Two inputs with one name send both values with a form.',
      'Pressing the track moves the nearer handle, so a thumb doesn’t have to hit the handle itself.',
      'The histogram and the values are extras for the eye, so they are aria-hidden: the inputs already say their value.',
      'For plain HTML, style="--_from: 0.2; --_to: 0.7" shows the right fill before og-ui.js starts.',
    ],
  },
  {
    slug: 'number-input',
    title: 'Number input',
    group: 'Forms',
    summary: 'A quantity with a minus and a plus button, held between a minimum and a maximum.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Seats',
        html: `<div class="og-field">
  <label class="og-label" for="{id}">Seats</label>
  <div class="og-number-input">
    <button type="button" class="og-number-input__button" data-og-step="-1" tabindex="-1" aria-label="Fewer seats"></button>
    <input type="number" class="og-number-input__field" id="{id}" min="1" max="8" value="2" />
    <button type="button" class="og-number-input__button" data-og-step="1" tabindex="-1" aria-label="More seats"></button>
  </div>
</div>`,
        react: `import { OgNumberInput } from '@og-ui/react';

<OgNumberInput label="Seats" min={1} max={8} defaultValue={2} decreaseLabel="Fewer seats" increaseLabel="More seats" />`,
      },
      {
        label: 'Decimal steps, at the limit',
        html: `<div class="og-field">
  <label class="og-label" for="{id}">Weight (kg)</label>
  <div class="og-number-input">
    <button type="button" class="og-number-input__button" data-og-step="-1" tabindex="-1" aria-label="Less"></button>
    <input type="number" class="og-number-input__field" id="{id}" min="0" max="5" step="0.5" value="5" />
    <button type="button" class="og-number-input__button" data-og-step="1" tabindex="-1" aria-label="More"></button>
  </div>
</div>`,
        react: `import { OgNumberInput } from '@og-ui/react';

<OgNumberInput label="Weight (kg)" min={0} max={5} step={0.5} defaultValue={5} decreaseLabel="Less" increaseLabel="More" />`,
      },
    ],
    react: `import { useState } from 'react';
import { OgNumberInput } from '@og-ui/react';

export function SeatPicker() {
  const [seats, setSeats] = useState(2);
  return (
    <OgNumberInput
      label="Seats"
      min={1}
      max={8}
      value={seats}
      onChange={(event) => setSeats(event.target.valueAsNumber || 1)}
      decreaseLabel="Fewer seats"
      increaseLabel="More seats"
    />
  );
}`,
    keyboard: [
      'One Tab stop, on the input: Arrow Up and Arrow Down change it by one step, and typing works.',
      'The buttons are for the mouse and touch, so Tab skips them.',
    ],
    notes: [
      'A native number input keeps min, max and step. A button that can’t change the value any more is disabled.',
      'Name each button by what it does (“Fewer seats”).',
      'This is a quantity. For the steps of a process, use Stepper.',
    ],
  },
  {
    slug: 'rating',
    title: 'Rating',
    group: 'Forms',
    summary: 'One to five stars to choose from, and a read-only version that shows fractions.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Choose',
        html: `<fieldset class="og-rating">
  <legend class="og-label">Rate your stay</legend>
  <input type="radio" class="og-rating__star" name="{id}" value="1" aria-label="1 star" />
  <input type="radio" class="og-rating__star" name="{id}" value="2" aria-label="2 stars" />
  <input type="radio" class="og-rating__star" name="{id}" value="3" aria-label="3 stars" />
  <input type="radio" class="og-rating__star" name="{id}" value="4" aria-label="4 stars" checked />
  <input type="radio" class="og-rating__star" name="{id}" value="5" aria-label="5 stars" />
</fieldset>`,
        react: `import { OgRating } from '@og-ui/react';

<OgRating label="Rate your stay" defaultValue={4} />`,
      },
      {
        label: 'Show an average',
        html: `<div style="display: flex; align-items: center; gap: 0.5rem">
  <span class="og-rating og-rating--display" role="img" aria-label="4.3 out of 5 stars" style="--og-rating: 4.3"></span>
  <span class="og-hint">4.3 from 128 stays</span>
</div>`,
        react: `import { OgRatingDisplay } from '@og-ui/react';

<OgRatingDisplay value={4.3} />`,
      },
    ],
    react: `import { useState } from 'react';
import { OgRating, OgRatingDisplay } from '@og-ui/react';

export function StayRating({ average }: { average: number }) {
  const [stars, setStars] = useState(0);
  return (
    <>
      <OgRatingDisplay value={average} />
      <OgRating label="Rate your stay" value={stars} onValueChange={setStars} />
    </>
  );
}`,
    keyboard: [
      'Tab reaches the chosen star, arrow keys change it (native radios).',
    ],
    notes: [
      'Empty stars are outlines, so the rating doesn’t depend on colour.',
      'The read-only version is one image: put the number in its aria-label.',
    ],
  },
  {
    slug: 'otp',
    title: 'One-time code',
    group: 'Forms',
    summary: 'A code from a text message or an app, in one real input that looks like separate boxes.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Six digits',
        html: `<div class="og-field">
  <label class="og-label" for="{id}">Code from your phone</label>
  <div class="og-otp">
    <input class="og-otp__input" id="{id}" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" />
    <span class="og-otp__box" aria-hidden="true"></span>
    <span class="og-otp__box" aria-hidden="true"></span>
    <span class="og-otp__box" aria-hidden="true"></span>
    <span class="og-otp__box" aria-hidden="true"></span>
    <span class="og-otp__box" aria-hidden="true"></span>
    <span class="og-otp__box" aria-hidden="true"></span>
  </div>
  <span class="og-hint">We sent 6 digits to the number ending in 42.</span>
</div>`,
        react: `import { OgOtp } from '@og-ui/react';

<OgOtp label="Code from your phone" hint="We sent 6 digits to the number ending in 42." />`,
      },
    ],
    react: `import { useState } from 'react';
import { OgOtp } from '@og-ui/react';

export function VerifyPhone({ onCode }: { onCode: (code: string) => void }) {
  const [code, setCode] = useState('');
  return (
    <OgOtp
      label="Code from your phone"
      value={code}
      onChange={(event) => {
        setCode(event.target.value);
        if (event.target.value.length === 6) onCode(event.target.value);
      }}
    />
  );
}`,
    keyboard: [
      'One Tab stop. Typing, Backspace, arrow keys, select all, paste and undo are the browser’s own.',
    ],
    notes: [
      'autocomplete="one-time-code" lets phones offer the code from a text message.',
      'One box for each character of maxlength. The boxes are decoration, so they are aria-hidden.',
      'A pasted “123 456” or “123-456” loses its space or dash.',
    ],
  },
  // Overlays -------------------------------------------------------------------
  {
    slug: 'dialog',
    title: 'Dialog and drawer',
    group: 'Overlays',
    summary: 'Modal <dialog>: the browser traps focus, handles Esc and returns focus to the trigger. Drawers slide from an edge.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Dialog',
        html: `<button type="button" class="og-button og-button--danger" data-og-open="{id}">Delete project</button>
<dialog class="og-dialog" id="{id}" aria-labelledby="{id}-t">
  <header class="og-dialog__header">
    <div>
      <h2 class="og-dialog__title" id="{id}-t">Delete project?</h2>
      <p class="og-dialog__description">This removes all 24 files. You can’t undo it.</p>
    </div>
    <button type="button" class="og-dialog__close" data-og-close aria-label="Close"></button>
  </header>
  <footer class="og-dialog__footer">
    <button type="button" class="og-button og-button--ghost" data-og-close>Cancel</button>
    <button type="button" class="og-button og-button--danger" data-og-close="delete">Delete</button>
  </footer>
</dialog>`,
        react: `import { useState } from 'react';
import { OgButton, OgDialog } from '@og-ui/react';

export function DeleteProjectDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OgButton variant="danger" onClick={() => setOpen(true)}>
        Delete project
      </OgButton>
      <OgDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete project?"
        description="This removes all 24 files. You can’t undo it."
        footer={
          <>
            <OgButton variant="ghost" data-og-close="">Cancel</OgButton>
            <OgButton variant="danger" data-og-close="delete">Delete</OgButton>
          </>
        }
      />
    </>
  );
}`,
      },
      {
        label: 'Profile dialog',
        html: `<button type="button" class="og-button og-button--primary" data-og-open="{id}-profile">Edit profile</button>
<dialog class="og-dialog" id="{id}-profile" aria-labelledby="{id}-pt">
  <header class="og-dialog__header">
    <div style="display: flex; align-items: center; gap: 0.75rem">
      <span class="og-avatar"><img src="/images/avatar-2.jpg" alt="Lucas Weber" /></span>
      <div>
        <h2 class="og-dialog__title" id="{id}-pt">Edit profile</h2>
        <p class="og-dialog__description">Update your public name and workspace role.</p>
      </div>
    </div>
    <button type="button" class="og-dialog__close" data-og-close aria-label="Close"></button>
  </header>
  <div class="og-dialog__body" style="display: grid; gap: 0.875rem">
    <label class="og-field"><span class="og-label">Display name</span><input class="og-input" value="Lucas Weber" /></label>
    <label class="og-field"><span class="og-label">Role</span><input class="og-input" value="Design Engineer" /></label>
  </div>
  <footer class="og-dialog__footer">
    <button type="button" class="og-button og-button--ghost" data-og-close>Cancel</button>
    <button type="button" class="og-button og-button--primary" data-og-close="save">Save profile</button>
  </footer>
</dialog>`,
        react: `import { useState } from 'react';
import { OgButton, OgDialog, OgInput } from '@og-ui/react';

export function ProfileDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OgButton variant="primary" onClick={() => setOpen(true)}>
        Edit profile
      </OgButton>
      <OgDialog
        open={open}
        onOpenChange={setOpen}
        title="Edit profile"
        description="Update your public name and workspace role."
        footer={
          <>
            <OgButton variant="ghost" data-og-close="">Cancel</OgButton>
            <OgButton variant="primary" data-og-close="save">Save profile</OgButton>
          </>
        }
      >
        <div style={{ display: 'grid', gap: '0.875rem' }}>
          <OgInput label="Display name" defaultValue="Lucas Weber" />
          <OgInput label="Role" defaultValue="Design Engineer" />
        </div>
      </OgDialog>
    </>
  );
}`,
      },
      {
        label: 'Drawer',
        html: `<button type="button" class="og-button" data-og-open="{id}">Filters</button>
<dialog class="og-dialog og-drawer" id="{id}" aria-labelledby="{id}-t">
  <header class="og-dialog__header">
    <h2 class="og-dialog__title" id="{id}-t">Filters</h2>
    <button type="button" class="og-dialog__close" data-og-close aria-label="Close"></button>
  </header>
  <div class="og-dialog__body" style="display: grid; gap: 0.75rem">
    <label class="og-check"><input type="checkbox" class="og-checkbox" checked /> Paid</label>
    <label class="og-check"><input type="checkbox" class="og-checkbox" /> Overdue</label>
    <label class="og-check"><input type="checkbox" class="og-checkbox" /> Draft</label>
  </div>
</dialog>`,
        react: `import { useState } from 'react';
import { OgButton, OgCheckbox, OgDialog } from '@og-ui/react';

export function FilterDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OgButton onClick={() => setOpen(true)}>Filters</OgButton>
      <OgDialog open={open} onOpenChange={setOpen} drawer title="Filters">
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <OgCheckbox label="Paid" defaultChecked />
          <OgCheckbox label="Overdue" />
          <OgCheckbox label="Draft" />
        </div>
      </OgDialog>
    </>
  );
}`,
      },
    ],
    react: `import { OgDialog, OgButton } from '@og-ui/react';

const [open, setOpen] = useState(false);

<OgButton onClick={() => setOpen(true)}>Delete project</OgButton>
<OgDialog
  open={open}
  onOpenChange={setOpen}
  title="Delete project?"
  description="This removes all 24 files."
  footer={<OgButton variant="danger" data-og-close="delete">Delete</OgButton>}
/>`,
    keyboard: [
      'Opening moves focus into the dialog (first focusable control).',
      'Tab stays inside; the page behind is inert.',
      'Esc closes; focus returns to the button that opened it.',
      'Buttons with data-og-close close it; clicking the backdrop closes it.',
    ],
    notes: ['For destructive dialogs consider autofocus on Cancel.'],
  },
  {
    slug: 'popover',
    title: 'Popover and menu',
    group: 'Overlays',
    summary: 'Native popover API (light dismiss, Esc, top layer), placed next to its trigger. A menu is a popover with role="menu".',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Popover',
        html: `<button type="button" class="og-button" popovertarget="{id}">Share</button>
<div popover id="{id}" class="og-popover">
  <div style="display: grid; gap: 0.75rem">
    <div style="display: flex; align-items: center; gap: 0.625rem">
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="Elena Rossi" /></span>
      <div>
        <strong style="display: block; font-size: 0.875rem">Share this project</strong>
        <span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Anyone with the link can view</span>
      </div>
    </div>
    <input class="og-input" readonly value="https://app.acme.dev/share/q4-report" aria-label="Share link" />
    <button type="button" class="og-button og-button--primary og-button--sm og-button--block">Copy invite link</button>
  </div>
</div>`,
        react: `import { OgButton, OgInput, OgPopover } from '@og-ui/react';

export function SharePopover() {
  return (
    <OgPopover trigger={<OgButton>Share</OgButton>}>
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        <OgInput label="Share link" readOnly defaultValue="https://app.acme.dev/share/q4-report" />
        <OgButton variant="primary" size="sm" block>
          Copy invite link
        </OgButton>
      </div>
    </OgPopover>
  );
}`,
      },
      {
        label: 'Menu',
        html: `<button type="button" class="og-button" popovertarget="{id}" aria-haspopup="menu">Actions ▾</button>
<div popover id="{id}" class="og-popover og-menu" role="menu" aria-label="Project actions">
  <button type="button" class="og-menu__item" role="menuitem"><span style="flex: 1">Rename</span><kbd class="og-kbd">R</kbd></button>
  <button type="button" class="og-menu__item" role="menuitem"><span style="flex: 1">Duplicate</span><kbd class="og-kbd">⌘D</kbd></button>
  <hr class="og-menu__separator" />
  <button type="button" class="og-menu__item og-menu__item--danger" role="menuitem"><span style="flex: 1">Delete</span><kbd class="og-kbd">⌫</kbd></button>
</div>`,
        react: `import { OgButton, OgKbd, OgMenu, OgMenuItem, OgMenuSeparator } from '@og-ui/react';

export function ProjectMenu() {
  return (
    <OgMenu trigger={<OgButton>Actions</OgButton>} label="Project actions">
      <OgMenuItem onClick={() => {}}>
        <span style={{ flex: 1 }}>Rename</span>
        <OgKbd>R</OgKbd>
      </OgMenuItem>
      <OgMenuItem onClick={() => {}}>
        <span style={{ flex: 1 }}>Duplicate</span>
        <OgKbd>⌘D</OgKbd>
      </OgMenuItem>
      <OgMenuSeparator />
      <OgMenuItem danger onClick={() => {}}>
        Delete
      </OgMenuItem>
    </OgMenu>
  );
}`,
      },
    ],
    react: `import { OgPopover, OgMenu, OgMenuItem, OgMenuSeparator, OgButton } from '@og-ui/react';

<OgPopover trigger={<OgButton>Share</OgButton>}>Anyone with the link can view it.</OgPopover>

<OgMenu trigger={<OgButton>Actions</OgButton>} label="Project actions">
  <OgMenuItem onClick={rename}>Rename</OgMenuItem>
  <OgMenuSeparator />
  <OgMenuItem danger onClick={remove}>Delete</OgMenuItem>
</OgMenu>`,
    keyboard: [
      'Enter or Space on the trigger opens it; a menu focuses its first item.',
      'Menu: Down/Up move (and wrap), Home/End jump to the first/last item.',
      'Esc closes and returns focus to the trigger; choosing an item does too.',
      'Tab closes a menu and moves on.',
    ],
    install: 'popover (menu: ogui add menu)',
  },
  {
    slug: 'panel',
    title: 'Panel',
    group: 'Overlays',
    summary: 'Docked beside the page, which stays usable. A drawer blocks it.',
    tileLayout: 'grid',
    tileHtml: `<aside class="og-panel" id="{id}" aria-labelledby="{id}-title" style="position: static; width: 100%">
  <header class="og-panel__header">
    <h2 class="og-panel__title" id="{id}-title">Diagram code</h2>
    <button type="button" class="og-panel__close" data-og-close aria-label="Close"></button>
  </header>
  <div class="og-panel__body">Edit a line and the board redraws.</div>
</aside>`,
    variants: [
      {
        label: 'Panel',
        html: `<button type="button" class="og-button" data-og-open="{id}">Diagram code</button>
<aside class="og-panel" id="{id}" aria-labelledby="{id}-title" hidden>
  <header class="og-panel__header">
    <h2 class="og-panel__title" id="{id}-title">Diagram code</h2>
    <button type="button" class="og-panel__close" data-og-close aria-label="Close"></button>
  </header>
  <div class="og-panel__body">Edit a line and the board redraws.</div>
</aside>`,
        react: `import { OgPanel } from '@og-ui/react';

{open && (
  <OgPanel title="Diagram code" onClose={() => setOpen(false)}>
    Edit a line and the board redraws.
  </OgPanel>
)}`,
      },
    ],
    react: `import { OgPanel } from '@og-ui/react';

{open && (
  <OgPanel title="Diagram code" onClose={() => setOpen(false)}>
    Edit a line and the board redraws.
  </OgPanel>
)}`,
    keyboard: ['Opening moves the focus into the panel and closing returns it. Tab can leave: it isn’t modal.'],
    notes: ['Label it with its title (aria-labelledby), so it is a named landmark.'],
  },
  {
    slug: 'tooltip',
    title: 'Tooltip',
    group: 'Overlays',
    summary: 'A CSS-only label on hover and keyboard focus. Esc hides it.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Tooltip',
        html: `<span class="og-tooltip" data-tip="Copy link"><button type="button" class="og-button og-button--icon" aria-label="Copy link">${SVG_COPY}</button></span>
<span class="og-tooltip" data-tip="Settings" data-tip-side="bottom"><button type="button" class="og-button og-button--icon" aria-label="Settings">${SVG_SETTINGS}</button></span>`,
        react: `import { OgButton, OgTooltip } from '@og-ui/react';

export function IconTooltips() {
  return (
    <>
      <OgTooltip content="Copy link">
        <OgButton icon aria-label="Copy link"><CopyIcon /></OgButton>
      </OgTooltip>
      <OgTooltip content="Settings" side="bottom">
        <OgButton icon aria-label="Settings"><SettingsIcon /></OgButton>
      </OgTooltip>
    </>
  );
}`,
      },
    ],
    react: `import { OgButton, OgTooltip } from '@og-ui/react';

<OgTooltip content="Copy link">
  <OgButton icon aria-label="Copy link"><CopyIcon /></OgButton>
</OgTooltip>`,
    keyboard: ['Shows on focus. Esc hides it without moving focus (WCAG 1.4.13); it returns after focus leaves.'],
    notes: ['The tooltip is decorative: put the same text in the control’s aria-label.'],
  },
  {
    slug: 'command',
    title: 'Command palette',
    group: 'Overlays',
    summary: 'Filterable command palette built on native <dialog> with arrow-key navigation and shortcut hints.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Command palette',
        html: `<button type="button" class="og-button" data-og-open="{id}-cmd">Command palette <kbd class="og-kbd">⌘K</kbd></button>
<dialog class="og-dialog og-command" id="{id}-cmd" data-og-command aria-label="Command palette">
  <div class="og-command__search">
    <span class="og-command__search-icon" aria-hidden="true"></span>
    <input class="og-command__input" type="search" placeholder="Jump to resource or action…" aria-label="Jump to resource or action" />
    <kbd class="og-kbd">Esc</kbd>
  </div>
  <div class="og-command__list" role="listbox" aria-label="Commands">
    <div class="og-command__group">
      <div class="og-command__heading">Navigation</div>
      <a class="og-command__item" role="option" aria-selected="true" href="#overview"><span class="og-command__label">Overview</span><span class="og-command__meta">Workspace</span><span class="og-command__shortcut"><kbd class="og-kbd">G</kbd><kbd class="og-kbd">O</kbd></span></a>
      <a class="og-command__item" role="option" aria-selected="false" href="#projects"><span class="og-command__label">Projects</span><span class="og-command__meta">Pipelines</span><span class="og-command__shortcut"><kbd class="og-kbd">G</kbd><kbd class="og-kbd">P</kbd></span></a>
    </div>
    <p class="og-command__empty" hidden>No matching results.</p>
  </div>
  <footer class="og-command__footer">
    <span><kbd class="og-kbd">↑</kbd> <kbd class="og-kbd">↓</kbd> navigate</span>
    <span><kbd class="og-kbd">↵</kbd> open</span>
  </footer>
</dialog>`,
        react: `import { useState } from 'react';
import { OgButton, OgCommand, OgKbd } from '@og-ui/react';

export function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OgButton onClick={() => setOpen(true)}>
        Command palette <OgKbd>⌘K</OgKbd>
      </OgButton>
      <OgCommand
        open={open}
        onOpenChange={setOpen}
        hotkey
        items={[
          { id: 'ov', label: 'Overview', meta: 'Workspace', group: 'Navigation', shortcut: ['G', 'O'], href: '#overview' },
          { id: 'pr', label: 'Projects', meta: 'Pipelines', group: 'Navigation', shortcut: ['G', 'P'], href: '#projects' },
        ]}
      />
    </>
  );
}`,
      },
    ],
    react: `import { OgCommand } from '@og-ui/react';

<OgCommand
  open={open}
  onOpenChange={setOpen}
  hotkey
  items={[
    { id: 'ov', label: 'Overview', meta: 'Workspace', group: 'Navigation', shortcut: ['G', 'O'], href: '#/' },
  ]}
/>`,
    keyboard: ['Typing filters items; ArrowUp and ArrowDown move selection; Enter activates the selected item; Esc closes and restores focus.'],
  },

  // Feedback -----------------------------------------------------------------
  {
    slug: 'toast',
    title: 'Toast',
    group: 'Feedback',
    summary: 'Notifications in one polite live region; errors use role="alert". They inherit the active theme and pause while hovered or focused.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Trigger a toast',
        html: `<button type="button" class="og-button og-button--primary" onclick="window.ogToast?.('Invoice sent', { variant: 'success', description: 'Northwind Co will receive it shortly.' })">Success toast</button>
<button type="button" class="og-button" onclick="window.ogToast?.('Card expires soon', { variant: 'warning', description: 'Update your billing card before Friday.' })">Warning toast</button>
<button type="button" class="og-button" onclick="window.ogToast?.('Theme switched', { variant: 'accent', description: 'All tokens updated in 1 attribute.' })">Accent toast</button>
<button type="button" class="og-button og-button--danger" onclick="window.ogToast?.('Payment failed', { variant: 'danger', description: 'The card was declined.' })">Error toast</button>`,
        react: `import { OgButton, useOgToast } from '@og-ui/react';

export function ToastTriggers() {
  const toast = useOgToast();

  return (
    <>
      <OgButton variant="primary" onClick={() => toast('Invoice sent', { variant: 'success', description: 'Northwind Co will receive it shortly.' })}>
        Success toast
      </OgButton>
      <OgButton onClick={() => toast('Card expires soon', { variant: 'warning', description: 'Update your billing card before Friday.' })}>
        Warning toast
      </OgButton>
      <OgButton variant="danger" onClick={() => toast('Payment failed', { variant: 'danger', description: 'The card was declined.' })}>
        Error toast
      </OgButton>
    </>
  );
}`,
      },
      {
        label: 'Inline preview',
        html: `<ol class="d-toast-preview">
  <li class="og-toast og-toast--success">
    <div class="og-toast__title">Invoice sent</div>
    <div class="og-toast__description">Northwind Co will receive it shortly.</div>
    <button class="og-toast__close" type="button" aria-label="Dismiss"></button>
  </li>
  <li class="og-toast og-toast--accent">
    <div class="og-toast__title">Deployment ready</div>
    <div class="og-toast__description">Production build published across 7 themes.</div>
    <button class="og-toast__close" type="button" aria-label="Dismiss"></button>
  </li>
</ol>`,
        react: `import { OgButton, useOgToast } from '@og-ui/react';

export function ToastExample() {
  const toast = useOgToast();

  return (
    <OgButton
      variant="primary"
      onClick={() => toast('Deployment ready', { variant: 'accent', description: 'Production build published across 7 themes.' })}
    >
      Notify deployment
    </OgButton>
  );
}`,
      },
    ],
    tileHtml: `<ol class="d-toast-preview">
  <li class="og-toast og-toast--success">
    <div class="og-toast__title">Invoice sent</div>
    <div class="og-toast__description">Northwind Co will receive it shortly.</div>
    <button class="og-toast__close" type="button" aria-label="Dismiss"></button>
  </li>
</ol>`,
    react: `import { useOgToast } from '@og-ui/react';

const toast = useOgToast();
toast('Invoice sent', { variant: 'success', description: 'Northwind Co will receive it shortly.' });`,
    keyboard: ['Focus is never moved to a toast. The Dismiss button is reachable at the end of the page.'],
    notes: [
      'Toasts close after 4 s; use duration: 0 for anything people must act on (WCAG 2.2.1).',
      'Call initOgUI() at start-up so the live region exists before the first toast.',
    ],
  },
  {
    slug: 'alert',
    title: 'Alert',
    group: 'Feedback',
    summary: 'Inline messages in four tones that adapt to every theme’s surface, border, shadow and highlight.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Tones',
        html: `<div style="display: grid; gap: 0.75rem; width: 100%; max-width: 34rem">
  <div class="og-alert og-alert--accent" role="status"><p class="og-alert__title">Design tokens synced</p><p class="og-alert__description">7 themes and 420 WCAG AA contrast pairs verified.</p></div>
  <div class="og-alert og-alert--success" role="status"><p class="og-alert__title">Payment received</p><p class="og-alert__description">$4,200 from Northwind Co landed in your account.</p></div>
  <div class="og-alert og-alert--warning" role="status"><p class="og-alert__title">Card expires soon</p><p class="og-alert__description">Update your billing method before 1 January.</p></div>
  <div class="og-alert og-alert--danger" role="alert"><p class="og-alert__title">Sync failed</p><p class="og-alert__description">We’ll retry automatically in 5 minutes.</p></div>
</div>`,
        react: `import { OgAlert } from '@og-ui/react';

export function AlertTones() {
  return (
    <div style={{ display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '34rem' }}>
      <OgAlert variant="accent" title="Design tokens synced">7 themes verified.</OgAlert>
      <OgAlert variant="success" title="Payment received">$4,200 from Northwind Co landed.</OgAlert>
      <OgAlert variant="warning" title="Card expires soon">Update before 1 January.</OgAlert>
      <OgAlert variant="danger" role="alert" title="Sync failed">Retrying in 5 minutes.</OgAlert>
    </div>
  );
}`,
      },
    ],
    tileHtml: `<div style="display: grid; gap: 0.625rem; width: 100%">
  <div class="og-alert og-alert--success" role="status"><p class="og-alert__title">Payment received</p><p class="og-alert__description">$4,200 from Northwind Co landed.</p></div>
  <div class="og-alert og-alert--warning" role="status"><p class="og-alert__title">Card expires soon</p><p class="og-alert__description">Update before 1 January.</p></div>
</div>`,
    react: `import { OgAlert } from '@og-ui/react';

<OgAlert variant="warning" title="Card expires soon">Update before 1 January.</OgAlert>`,
    keyboard: ['Not focusable. role="status" is announced politely; use role="alert" only for urgent errors.'],
  },
  {
    slug: 'progress',
    title: 'Progress',
    group: 'Feedback',
    summary: 'A native <progress>; leave out value for an indeterminate bar.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Determinate and indeterminate',
        html: `<div style="display: grid; gap: 1rem; width: 100%; max-width: 24rem">
  <div style="display: grid; gap: 0.375rem">
    <div style="display: flex; justify-content: space-between; font-size: 0.8125rem">
      <span class="og-label">Asset upload</span>
      <span style="color: var(--og-color-text-muted)">64%</span>
    </div>
    <progress class="og-progress" value="64" max="100" aria-label="Asset upload"></progress>
  </div>
  <div style="display: grid; gap: 0.375rem">
    <span class="og-label">Compiling theme registry…</span>
    <progress class="og-progress" aria-label="Loading"></progress>
  </div>
</div>`,
        react: `import { OgProgress } from '@og-ui/react';

export function ProgressBars() {
  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%', maxWidth: '24rem' }}>
      <OgProgress value={64} aria-label="Asset upload" />
      <OgProgress aria-label="Compiling theme registry" />
    </div>
  );
}`,
      },
    ],
    react: `import { OgProgress } from '@og-ui/react';

<OgProgress value={64} aria-label="Asset upload" />`,
    keyboard: ['Not focusable. Give it an aria-label.'],
  },
  {
    slug: 'ring',
    title: 'Progress ring',
    group: 'Feedback',
    summary: 'A circular gauge with the value in the middle.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Progress',
        html: `<div class="og-ring" role="progressbar" aria-valuenow="72" aria-label="Upload" style="--og-ring: 72">72%</div>`,
        react: `import { OgRing } from '@og-ui/react';

<OgRing label="Upload" value={72} />`,
      },
      {
        label: 'Sizes and colours',
        html: `<div class="og-ring og-ring--sm og-ring--success" role="meter" aria-valuenow="94" aria-label="Uptime" style="--og-ring: 94">94%</div>
<div class="og-ring" role="meter" aria-valuenow="58" aria-label="Storage used" style="--og-ring: 58">58%</div>
<div class="og-ring og-ring--lg og-ring--warning" role="meter" aria-valuenow="31" aria-label="Battery" style="--og-ring: 31">31%</div>`,
        react: `import { OgRing } from '@og-ui/react';

<OgRing role="meter" label="Uptime" value={94} size="sm" variant="success" />
<OgRing role="meter" label="Storage used" value={58} />
<OgRing role="meter" label="Battery" value={31} size="lg" variant="warning" />`,
      },
    ],
    react: `import { OgRing } from '@og-ui/react';

<OgRing role="meter" label="Storage used" value={11.6} max={20}>
  11.6 GB
</OgRing>`,
    keyboard: [
      'Not interactive.',
    ],
    notes: [
      'role="progressbar" for a task that is running, role="meter" for a level such as disk space or a score.',
      '--og-ring is a percentage from 0 to 100. Set it together with aria-valuenow.',
      'A new value moves the arc; it jumps under reduced motion.',
    ],
  },
  {
    slug: 'skeleton',
    title: 'Skeleton',
    group: 'Feedback',
    summary: 'Placeholders while content loads.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Card and profile placeholders',
        html: `<div aria-busy="true" class="og-card" style="width: 100%; max-width: 24rem">
  <div class="og-skeleton" style="width: 100%; height: 8rem; border-radius: var(--og-radius-md)"></div>
  <div style="display: flex; gap: 0.75rem; align-items: center">
    <div class="og-skeleton og-skeleton--circle" style="width: 2.5rem; height: 2.5rem"></div>
    <div style="flex: 1; display: grid; gap: 0.5rem">
      <div class="og-skeleton og-skeleton--text" style="width: 68%"></div>
      <div class="og-skeleton og-skeleton--text" style="width: 42%"></div>
    </div>
  </div>
</div>`,
        react: `import { OgCard, OgSkeleton } from '@og-ui/react';

export function LoadingCard() {
  return (
    <OgCard aria-busy="true" style={{ width: '100%', maxWidth: '24rem' }}>
      <OgSkeleton style={{ width: '100%', height: '8rem', borderRadius: 'var(--og-radius-md)' }} />
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: '0.75rem' }}>
        <OgSkeleton shape="circle" style={{ width: '2.5rem', height: '2.5rem' }} />
        <div style={{ flex: 1, display: 'grid', gap: '0.5rem' }}>
          <OgSkeleton shape="text" style={{ width: '68%' }} />
          <OgSkeleton shape="text" style={{ width: '42%' }} />
        </div>
      </div>
    </OgCard>
  );
}`,
      },
    ],
    react: `import { OgSkeleton } from '@og-ui/react';

<OgSkeleton shape="circle" style={{ width: 40, height: 40 }} />
<OgSkeleton shape="text" style={{ width: '70%' }} />`,
    keyboard: ['Hidden from screen readers; set aria-busy on the region that is loading.'],
  },
  {
    slug: 'empty-state',
    title: 'Empty state',
    group: 'Feedback',
    summary: 'Dashed inset zero-data placeholder with icon, title, description and call to action.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Empty list',
        html: `<div class="og-empty-state" style="width: 100%; max-width: 26rem">
  <div class="og-empty-state__icon" aria-hidden="true">${SVG_FOLDER}</div>
  <h3 class="og-empty-state__title">No projects configured</h3>
  <p class="og-empty-state__description">Connect a Git repository to run tests, build images and route domains automatically.</p>
  <div class="og-empty-state__actions">
    <button type="button" class="og-button og-button--primary og-button--sm">New project</button>
  </div>
</div>`,
        react: `import { OgButton, OgEmptyState } from '@og-ui/react';

export function EmptyProjects() {
  return (
    <OgEmptyState
      title="No projects configured"
      description="Connect a Git repository to run tests and deploy automatically."
      actions={<OgButton variant="primary" size="sm">New project</OgButton>}
    />
  );
}`,
      },
    ],
    react: `import { OgButton, OgEmptyState } from '@og-ui/react';

<OgEmptyState
  title="No projects configured"
  description="Connect a Git repository to deploy automatically."
  actions={<OgButton variant="primary" size="sm">New project</OgButton>}
/>`,
    keyboard: ['Action buttons inside __actions receive normal Tab focus.'],
  },

  // Navigation & data --------------------------------------------------------------
  {
    slug: 'tabs',
    title: 'Tabs',
    group: 'Navigation & data',
    summary: 'WAI-ARIA tabs with automatic activation and roving focus.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Tabs',
        html: `<div class="og-tabs" data-og-tabs style="width: 100%; max-width: 30rem">
  <div class="og-tabs__list" role="tablist" aria-label="Settings">
    <button type="button" class="og-tabs__tab" role="tab" aria-selected="true" aria-controls="{id}-1" id="{id}-1t">Profile</button>
    <button type="button" class="og-tabs__tab" role="tab" aria-selected="false" aria-controls="{id}-2" id="{id}-2t" tabindex="-1">Billing</button>
    <button type="button" class="og-tabs__tab" role="tab" aria-selected="false" aria-controls="{id}-3" id="{id}-3t" tabindex="-1">Team</button>
  </div>
  <div class="og-tabs__panel og-card" role="tabpanel" id="{id}-1" aria-labelledby="{id}-1t" tabindex="0">
    <div style="display: flex; align-items: center; gap: 0.75rem">
      <span class="og-avatar"><img src="/images/avatar-2.jpg" alt="Lucas Weber" /></span>
      <div>
        <strong style="display: block">Lucas Weber</strong>
        <span style="color: var(--og-color-text-muted); font-size: 0.8125rem">Staff Product Engineer · UTC-8</span>
      </div>
    </div>
  </div>
  <div class="og-tabs__panel og-card" role="tabpanel" id="{id}-2" aria-labelledby="{id}-2t" tabindex="0" hidden>Plan: Team (10 seats) · Next invoice $29 on 1 Jan.</div>
  <div class="og-tabs__panel og-card" role="tabpanel" id="{id}-3" aria-labelledby="{id}-3t" tabindex="0" hidden>4 active collaborators across Design &amp; Engineering.</div>
</div>`,
        react: `import { OgTabs } from '@og-ui/react';

export function SettingsTabs() {
  return (
    <OgTabs
      label="Settings"
      items={[
        { value: 'profile', label: 'Profile', content: 'Lucas Weber · Staff Product Engineer · UTC-8' },
        { value: 'billing', label: 'Billing', content: 'Plan: Team (10 seats) · Next invoice $29 on 1 Jan.' },
        { value: 'team', label: 'Team', content: '4 active collaborators across Design & Engineering.' },
      ]}
    />
  );
}`,
      },
    ],
    react: `import { OgTabs } from '@og-ui/react';

<OgTabs
  label="Settings"
  items={[
    { value: 'profile', label: 'Profile', content: 'Name, photo and timezone.' },
    { value: 'billing', label: 'Billing', content: 'Plan and invoices.' },
  ]}
  onValueChange={(v) => console.log(v)}
/>`,
    keyboard: [
      'The tab list is one Tab stop (only the selected tab has tabindex="0").',
      'Left/Right move between tabs and select them (Up/Down with aria-orientation="vertical"); they wrap.',
      'Home/End go to the first/last tab.',
      'Tab moves from the tab list into the panel.',
    ],
  },
  {
    slug: 'accordion',
    title: 'Accordion',
    group: 'Navigation & data',
    summary: 'Native <details>: works without JavaScript. The same name keeps one item open.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'One open at a time',
        html: `<div class="og-accordion" style="width: 100%; max-width: 30rem">
  <details name="{id}" open><summary>What is OG UI?</summary><div class="og-accordion__content">One component library with seven design themes, zero CSS rewrites.</div></details>
  <details name="{id}"><summary>Does it need React?</summary><div class="og-accordion__content">No. It works with React, Next.js, Vue, Angular, or plain HTML via CSS classes and a 7 KB script.</div></details>
  <details name="{id}"><summary>Is it accessible?</summary><div class="og-accordion__content">Every theme is contrast-checked and every component keyboard-tested.</div></details>
</div>`,
        react: `import { OgAccordion, OgAccordionItem } from '@og-ui/react';

export function FaqAccordion() {
  return (
    <OgAccordion single style={{ width: '100%', maxWidth: '30rem' }}>
      <OgAccordionItem title="What is OG UI?" open>
        One component library with seven design themes, zero CSS rewrites.
      </OgAccordionItem>
      <OgAccordionItem title="Does it need React?">
        No. It works with React, Next.js, Vue, Angular, or plain HTML.
      </OgAccordionItem>
      <OgAccordionItem title="Is it accessible?">
        Every theme is contrast-checked and every component keyboard-tested.
      </OgAccordionItem>
    </OgAccordion>
  );
}`,
      },
    ],
    react: `import { OgAccordion, OgAccordionItem } from '@og-ui/react';

<OgAccordion single>
  <OgAccordionItem title="What is OG UI?" open>One library, seven themes.</OgAccordionItem>
  <OgAccordionItem title="Does it need React?">No.</OgAccordionItem>
</OgAccordion>`,
    keyboard: ['Tab moves between headers; Enter or Space opens and closes.'],
  },
  {
    slug: 'table',
    title: 'Table',
    group: 'Navigation & data',
    summary: 'Data tables with opt-in column sorting and search. They scroll sideways on small screens; compact density tightens rows.',
    tileLayout: 'full',
    variants: [
      {
        label: 'Sorting and column search',
        html: `<div style="width: 100%">
  <div class="og-table-toolbar">
    <input class="og-input" type="search" placeholder="Search clients…" aria-label="Search clients" data-og-filter="{id}-inv" data-og-filter-col="1" />
    <input class="og-input" type="search" placeholder="Search all columns…" aria-label="Search all columns" data-og-filter="{id}-inv" />
  </div>
  <div class="og-table-wrap">
    <table class="og-table" id="{id}-inv">
      <thead>
        <tr>
          <th aria-sort="none"><button type="button" class="og-table__sort">Invoice</button></th>
          <th aria-sort="none"><button type="button" class="og-table__sort">Client</button></th>
          <th>Plan</th>
          <th aria-sort="none"><button type="button" class="og-table__sort">Status</button></th>
          <th class="og-table__num" aria-sort="none"><button type="button" class="og-table__sort">Amount</button></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>#1042</td>
          <td><span style="display: inline-flex; align-items: center; gap: 0.5rem"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Maya Chen" /></span>Acme Ltd</span></td>
          <td>Team</td>
          <td><span class="og-badge og-badge--warning">Pending</span></td>
          <td class="og-table__num">$4,200</td>
        </tr>
        <tr>
          <td>#1041</td>
          <td><span style="display: inline-flex; align-items: center; gap: 0.5rem"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-2.jpg" alt="Lucas Weber" /></span>Northwind</span></td>
          <td>Enterprise</td>
          <td><span class="og-badge og-badge--success">Paid</span></td>
          <td class="og-table__num">$12,800</td>
        </tr>
        <tr>
          <td>#1040</td>
          <td><span style="display: inline-flex; align-items: center; gap: 0.5rem"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="Elena Rossi" /></span>Globex</span></td>
          <td>Pro</td>
          <td><span class="og-badge og-badge--danger">Overdue</span></td>
          <td class="og-table__num">$2,150</td>
        </tr>
        <tr>
          <td>#1039</td>
          <td><span style="display: inline-flex; align-items: center; gap: 0.5rem"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-4.jpg" alt="Noah Kim" /></span>Studio Nord</span></td>
          <td>Team</td>
          <td><span class="og-badge og-badge--accent">Draft</span></td>
          <td class="og-table__num">$6,400</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>`,
        react: `import { useMemo, useState } from 'react';
import { OgBadge, OgInput, OgTable } from '@og-ui/react';

const INVOICES = [
  { id: '#1042', client: 'Acme Ltd', plan: 'Team', status: 'Pending', amount: 4200 },
  { id: '#1041', client: 'Northwind', plan: 'Enterprise', status: 'Paid', amount: 12800 },
  { id: '#1040', client: 'Globex', plan: 'Pro', status: 'Overdue', amount: 2150 },
  { id: '#1039', client: 'Studio Nord', plan: 'Team', status: 'Draft', amount: 6400 },
];

export function InvoicesTable() {
  const [query, setQuery] = useState('');
  const rows = useMemo(
    () => INVOICES.filter((r) => r.client.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <div style={{ width: '100%' }}>
      <div className="og-table-toolbar">
        <OgInput type="search" placeholder="Search clients…" aria-label="Search clients" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <OgTable>
        <thead>
          <tr><th>Invoice</th><th>Client</th><th>Plan</th><th>Status</th><th className="og-table__num">Amount</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.client}</td>
              <td>{r.plan}</td>
              <td><OgBadge>{r.status}</OgBadge></td>
              <td className="og-table__num">\${r.amount.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </OgTable>
    </div>
  );
}`,
      },
    ],
    react: `import { useMemo, useState } from 'react';
import { OgInput, OgTable } from '@og-ui/react';

// In React, keep sort and search in state and render the rows you want;
// og-ui.js's DOM sorting is for plain HTML pages.
<OgTable>
  <thead>
    <tr>
      <th>Client</th>
      <th className="og-table__num">Amount</th>
    </tr>
  </thead>
  <tbody>
    {rows.map((r) => (
      <tr key={r.id}><td>{r.client}</td><td className="og-table__num">{r.amount}</td></tr>
    ))}
  </tbody>
</OgTable>`,
    keyboard: [
      'Sortable headers are buttons inside <th>: Tab to one, Enter or Space sorts; aria-sort tells screen readers the order.',
      'Search inputs need a label (aria-label or a visible <label>); rows that do not match get the hidden attribute.',
      'Opt in per column: only headers with .og-table__sort sort; data-og-filter-col picks the column a search reads (omit it to search every cell); data-og-sort-value on a <td> overrides its sort key.',
    ],
  },
  {
    slug: 'pagination',
    title: 'Pagination',
    group: 'Navigation & data',
    summary: 'Page links in a labelled nav with the current page marked.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Pagination',
        html: `<nav class="og-pagination" aria-label="Pagination">
  <a class="og-pagination__item" href="#" aria-label="Previous page" aria-disabled="true">${SVG_CHEVRON_LEFT}</a>
  <a class="og-pagination__item" href="#" aria-current="page">1</a>
  <a class="og-pagination__item" href="#">2</a>
  <a class="og-pagination__item" href="#">3</a>
  <span class="og-pagination__gap" aria-hidden="true">…</span>
  <a class="og-pagination__item" href="#">12</a>
  <a class="og-pagination__item" href="#" aria-label="Next page">${SVG_CHEVRON_RIGHT}</a>
</nav>`,
        react: `import { useState } from 'react';
import { OgPagination } from '@og-ui/react';

export function PageNav() {
  const [page, setPage] = useState(1);

  return <OgPagination page={page} pageCount={12} onPageChange={setPage} />;
}`,
      },
    ],
    react: `import { OgPagination } from '@og-ui/react';

<OgPagination page={page} pageCount={12} onPageChange={setPage} />
// or links: getHref={(p) => \`?page=\${p}\`}`,
    keyboard: ['Tab moves through the links; Enter follows one. A disabled link stays focusable but does nothing.'],
  },
  {
    slug: 'segmented',
    title: 'Segmented control',
    group: 'Navigation & data',
    summary: 'Pill-track segmented filter bar with roving keyboard focus and optional item counts.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Filter bar',
        html: `<div class="og-segmented" role="radiogroup" aria-label="Deployment status" data-og-segmented>
  <button type="button" class="og-segmented__item" role="radio" aria-checked="true" data-value="all">All <span class="og-segmented__count">12</span></button>
  <button type="button" class="og-segmented__item" role="radio" aria-checked="false" tabindex="-1" data-value="success">Success <span class="og-segmented__count">11</span></button>
  <button type="button" class="og-segmented__item" role="radio" aria-checked="false" tabindex="-1" data-value="failed">Failed <span class="og-segmented__count">1</span></button>
</div>`,
        react: `import { useState } from 'react';
import { OgSegmented } from '@og-ui/react';

export function StatusFilter() {
  const [status, setStatus] = useState<'all' | 'success' | 'failed'>('all');

  return (
    <OgSegmented
      label="Deployment status"
      value={status}
      onValueChange={setStatus}
      options={[
        { value: 'all', label: 'All', count: 12 },
        { value: 'success', label: 'Success', count: 11 },
        { value: 'failed', label: 'Failed', count: 1 },
      ]}
    />
  );
}`,
      },
    ],
    react: `import { OgSegmented } from '@og-ui/react';

<OgSegmented
  label="Deployment status"
  value={status}
  onValueChange={setStatus}
  options={[
    { value: 'all', label: 'All', count: 12 },
    { value: 'success', label: 'Success', count: 11 },
    { value: 'failed', label: 'Failed', count: 1 },
  ]}
/>`,
    keyboard: ['One tab stop; ArrowLeft/ArrowRight move selection and focus, Home/End jump to ends.'],
  },
  {
    slug: 'breadcrumb',
    title: 'Breadcrumb',
    group: 'Navigation & data',
    summary: 'Hierarchical page trail with semantic aria-current="page" on the active step.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Path trail',
        html: `<nav class="og-breadcrumb" aria-label="Breadcrumb">
  <ol class="og-breadcrumb__list">
    <li class="og-breadcrumb__item"><a class="og-breadcrumb__link" href="#">Overview</a></li>
    <li class="og-breadcrumb__sep" aria-hidden="true">/</li>
    <li class="og-breadcrumb__item"><a class="og-breadcrumb__link" href="#">Projects</a></li>
    <li class="og-breadcrumb__sep" aria-hidden="true">/</li>
    <li class="og-breadcrumb__item"><span class="og-breadcrumb__link" aria-current="page">Core Platform</span></li>
  </ol>
</nav>`,
        react: `import { OgBreadcrumb } from '@og-ui/react';

export function ProjectBreadcrumb() {
  return (
    <OgBreadcrumb
      items={[
        { label: 'Overview', href: '#/' },
        { label: 'Projects', href: '#/projects' },
        { label: 'Core Platform' },
      ]}
    />
  );
}`,
      },
    ],
    react: `import { OgBreadcrumb } from '@og-ui/react';

<OgBreadcrumb items={[{ label: 'Overview', href: '#/' }, { label: 'Projects', href: '#/projects' }, { label: 'Core Platform' }]} />`,
    keyboard: ['Links focus with Tab; the current page item is marked with aria-current="page".'],
  },
  {
    slug: 'stepper',
    title: 'Stepper',
    group: 'Navigation & data',
    summary: 'Horizontal or vertical step and pipeline stage progression indicator.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Pipeline stages',
        html: `<ol class="og-stepper" aria-label="Pipeline stages" style="width: 100%">
  <li class="og-stepper__item" data-status="complete"><span class="og-stepper__marker" aria-hidden="true">${SVG_CHECK}</span><div class="og-stepper__content"><span class="og-stepper__title">Checkout</span><span class="og-stepper__meta">1.2s</span></div></li>
  <li class="og-stepper__item" data-status="complete"><span class="og-stepper__marker" aria-hidden="true">${SVG_CHECK}</span><div class="og-stepper__content"><span class="og-stepper__title">Build</span><span class="og-stepper__meta">42s</span></div></li>
  <li class="og-stepper__item" data-status="current" aria-current="step"><span class="og-stepper__marker" aria-hidden="true">3</span><div class="og-stepper__content"><span class="og-stepper__title">Deploy</span><span class="og-stepper__meta">Running</span></div></li>
  <li class="og-stepper__item" data-status="pending"><span class="og-stepper__marker" aria-hidden="true">4</span><div class="og-stepper__content"><span class="og-stepper__title">Health</span><span class="og-stepper__meta">Pending</span></div></li>
</ol>`,
        react: `import { OgStepper } from '@og-ui/react';

export function DeployStepper() {
  return (
    <OgStepper
      steps={[
        { title: 'Checkout', meta: '1.2s', status: 'complete' },
        { title: 'Build', meta: '42s', status: 'complete' },
        { title: 'Deploy', meta: 'Running', status: 'current' },
        { title: 'Health', meta: 'Pending', status: 'pending' },
      ]}
    />
  );
}`,
      },
    ],
    react: `import { OgStepper } from '@og-ui/react';

<OgStepper
  steps={[
    { title: 'Checkout', meta: '1.2s', status: 'complete' },
    { title: 'Build', meta: '42s', status: 'complete' },
    { title: 'Deploy', meta: 'Running', status: 'current' },
    { title: 'Health', meta: 'Pending', status: 'pending' },
  ]}
/>`,
    keyboard: ['Read-only steps are plain list items with aria-current="step"; clickable steps use __trigger buttons.'],
  },
  {
    slug: 'sparkline',
    title: 'Sparkline',
    group: 'Navigation & data',
    summary: 'A small trend line for a stat or a table row, drawn as inline SVG.',
    tileLayout: 'wide',
    tileHtml: `<svg class="og-sparkline" viewBox="0 12 7 19" preserveAspectRatio="none" role="img" aria-label="Signups, last 8 weeks: up from 12 to 31">
  <polyline class="og-sparkline__line" points="0,12 1,18 2,15 3,22 4,19 5,26 6,24 7,31" />
  <path class="og-sparkline__end" d="M7 31h0" />
</svg>`,
    variants: [
      {
        label: 'In a stat',
        html: `<article class="og-stat" style="width: 100%; max-width: 16rem">
  <div class="og-stat__head"><span class="og-stat__label">Signups</span></div>
  <div class="og-stat__value">31</div>
  <svg class="og-sparkline og-sparkline--block" viewBox="0 12 7 19" preserveAspectRatio="none" role="img" aria-label="Signups, last 8 weeks: up from 12 to 31">
    <polyline class="og-sparkline__line" points="0,12 1,18 2,15 3,22 4,19 5,26 6,24 7,31" />
    <path class="og-sparkline__end" d="M7 31h0" />
  </svg>
</article>`,
        react: `import { OgSparkline } from '@og-ui/react';

<article className="og-stat" style={{ width: '100%', maxWidth: '16rem' }}>
  <div className="og-stat__head"><span className="og-stat__label">Signups</span></div>
  <div className="og-stat__value">31</div>
  <OgSparkline block data={[12, 18, 15, 22, 19, 26, 24, 31]} label="Signups, last 8 weeks: up from 12 to 31" />
</article>`,
      },
      {
        label: 'In a table',
        html: `<div class="og-table-wrap">
  <table class="og-table">
    <thead><tr><th>Page</th><th>7 days</th><th class="og-table__num">Visits</th></tr></thead>
    <tbody>
      <tr>
        <td>Pricing</td>
        <td>
          <svg class="og-sparkline og-sparkline--success" viewBox="0 210 6 190" preserveAspectRatio="none" role="img" aria-label="Up from 210 to 400 a day">
            <polyline class="og-sparkline__line" points="0,210 1,240 2,235 3,290 4,320 5,310 6,400" />
            <path class="og-sparkline__end" d="M6 400h0" />
          </svg>
        </td>
        <td class="og-table__num">2,005</td>
      </tr>
      <tr>
        <td>Docs</td>
        <td>
          <svg class="og-sparkline og-sparkline--danger" viewBox="0 90 6 170" preserveAspectRatio="none" role="img" aria-label="Down from 260 to 90 a day">
            <polyline class="og-sparkline__line" points="0,260 1,240 2,250 3,180 4,190 5,120 6,90" />
            <path class="og-sparkline__end" d="M6 90h0" />
          </svg>
        </td>
        <td class="og-table__num">1,330</td>
      </tr>
    </tbody>
  </table>
</div>`,
        react: `import { OgSparkline } from '@og-ui/react';

<td>
  <OgSparkline data={[210, 240, 235, 290, 320, 310, 400]} variant="success" label="Up from 210 to 400 a day" />
</td>
<td>
  <OgSparkline data={[260, 240, 250, 180, 190, 120, 90]} variant="danger" label="Down from 260 to 90 a day" />
</td>`,
      },
    ],
    react: `import { OgSparkline } from '@og-ui/react';

<OgSparkline data={[12, 18, 15, 22, 19, 26, 24, 31]} label="Signups, last 8 weeks: up from 12 to 31" />`,
    keyboard: [
      'Not interactive.',
    ],
    notes: [
      'The points are your data as it is: “index,value”. viewBox is “0 lowest last-index highest-minus-lowest”; the CSS turns it the right way up.',
      'Say what the line shows in aria-label: the start, the end and the direction.',
      'Keep the number it belongs to beside it as text. A sparkline shows a shape, not values.',
    ],
  },

  {
    slug: 'sidebar',
    title: 'Sidebar',
    group: 'Navigation & data',
    summary: 'App navigation in groups, with icons and counts. It collapses to icons, and becomes a drawer on small screens.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Sidebar',
        html: `<button type="button" class="og-button og-button--icon og-sidebar__trigger" popovertarget="{id}" aria-label="Open menu">${SVG_MENU}</button>
<nav class="og-sidebar" id="{id}" popover aria-label="Workspace">
  <header class="og-sidebar__header">
    <a class="og-sidebar__brand" href="#"><span class="og-sidebar__icon" aria-hidden="true">${SVG_BOX}</span><span class="og-sidebar__label">Acme</span></a>
    <button type="button" class="og-button og-button--ghost og-button--icon og-sidebar__toggle" data-og-sidebar-toggle aria-expanded="true" aria-label="Sidebar"></button>
  </header>
  <div class="og-sidebar__body">
    <div class="og-sidebar__group">
      <ul class="og-sidebar__list">
        <li><a class="og-sidebar__link" href="#" aria-current="page"><span class="og-sidebar__icon" aria-hidden="true">${SVG_INBOX}</span><span class="og-sidebar__label">Inbox</span><span class="og-badge og-sidebar__count">4<span class="og-sr-only"> unread</span></span></a></li>
        <li><a class="og-sidebar__link" href="#"><span class="og-sidebar__icon" aria-hidden="true">${SVG_SETTINGS}</span><span class="og-sidebar__label">Settings</span></a></li>
      </ul>
    </div>
    <details class="og-sidebar__group" open>
      <summary class="og-sidebar__heading"><span class="og-sidebar__label">Chats</span></summary>
      <ul class="og-sidebar__list">
        <li><a class="og-sidebar__link" href="#"><span class="og-sidebar__icon" aria-hidden="true">${SVG_CHAT}</span><span class="og-sidebar__label">Why the deploy failed</span></a></li>
        <li><a class="og-sidebar__link" href="#"><span class="og-sidebar__icon" aria-hidden="true">${SVG_CHAT}</span><span class="og-sidebar__label">Release notes for 0.7</span></a></li>
      </ul>
    </details>
  </div>
</nav>`,
        react: `import { OgSidebar, OgSidebarGroup, OgSidebarItem, OgSidebarTrigger } from '@og-ui/react';

export function AppSidebar() {
  return (
    <>
      <OgSidebarTrigger sidebar="app-nav" />
      <OgSidebar id="app-nav" label="Workspace" brand="Acme" brandIcon={<BoxIcon />}>
        <OgSidebarGroup>
          <OgSidebarItem href="/inbox" icon={<InboxIcon />} count={<>4<span className="og-sr-only"> unread</span></>} current>
            Inbox
          </OgSidebarItem>
          <OgSidebarItem href="/settings" icon={<SettingsIcon />}>Settings</OgSidebarItem>
        </OgSidebarGroup>
        <OgSidebarGroup title="Chats" collapsible>
          <OgSidebarItem href="/chats/1" icon={<ChatIcon />}>Why the deploy failed</OgSidebarItem>
          <OgSidebarItem href="/chats/2" icon={<ChatIcon />}>Release notes for 0.7</OgSidebarItem>
        </OgSidebarGroup>
      </OgSidebar>
    </>
  );
}`,
      },
      {
        label: 'Collapsed',
        html: `<nav class="og-sidebar" data-collapsed aria-label="Project">
  <header class="og-sidebar__header">
    <button type="button" class="og-button og-button--ghost og-button--icon og-sidebar__toggle" data-og-sidebar-toggle aria-expanded="false" aria-label="Sidebar"></button>
  </header>
  <div class="og-sidebar__body">
    <div class="og-sidebar__group">
      <div class="og-sidebar__heading" id="{id}-work"><span class="og-sidebar__label">Work</span></div>
      <ul class="og-sidebar__list" aria-labelledby="{id}-work">
        <li><a class="og-sidebar__link" href="#" aria-current="page"><span class="og-sidebar__icon" aria-hidden="true">${SVG_INBOX}</span><span class="og-sidebar__label">Inbox</span><span class="og-badge og-sidebar__count">4<span class="og-sr-only"> unread</span></span></a></li>
        <li><a class="og-sidebar__link" href="#"><span class="og-sidebar__icon" aria-hidden="true">${SVG_CHAT}</span><span class="og-sidebar__label">Chats</span></a></li>
        <li><a class="og-sidebar__link" href="#"><span class="og-sidebar__icon" aria-hidden="true">${SVG_SETTINGS}</span><span class="og-sidebar__label">Settings</span></a></li>
      </ul>
    </div>
  </div>
</nav>`,
        react: `import { useState } from 'react';
import { OgSidebar, OgSidebarGroup, OgSidebarItem } from '@og-ui/react';

export function ProjectSidebar() {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <OgSidebar id="project-nav" label="Project" collapsed={collapsed} onCollapsedChange={setCollapsed}>
      <OgSidebarGroup title="Work">
        <OgSidebarItem href="/inbox" icon={<InboxIcon />} count={4} current>Inbox</OgSidebarItem>
        <OgSidebarItem href="/chats" icon={<ChatIcon />}>Chats</OgSidebarItem>
        <OgSidebarItem href="/settings" icon={<SettingsIcon />}>Settings</OgSidebarItem>
      </OgSidebarGroup>
    </OgSidebar>
  );
}`,
      },
    ],
    react: `import { OgSidebar, OgSidebarGroup, OgSidebarItem, OgSidebarTrigger } from '@og-ui/react';

<OgSidebarTrigger sidebar="app-nav" />
<OgSidebar id="app-nav" label="Workspace" brand="Acme">
  <OgSidebarGroup title="Chats" collapsible>
    <OgSidebarItem href="/inbox" icon={<InboxIcon />} count={4} current>Inbox</OgSidebarItem>
  </OgSidebarGroup>
</OgSidebar>`,
    keyboard: [
      'Tab walks the links. Enter or Space on a group heading opens and closes it.',
      'The collapse button keeps one name and says expanded or collapsed. Collapsed links keep their names, and show them beside the icon on hover and focus; Esc hides that.',
      'On small screens the menu button opens a drawer. Esc, a click outside, a link or the sidebar button closes it, and Esc returns the focus to the menu button.',
    ],
    notes: [
      'Leave out the popover attribute to keep the sidebar in the page at every width. Set the width with --og-sidebar-width.',
      'To remember the choice, save it when data-collapsed changes (onCollapsedChange in React) and render the attribute on load.',
      'Each link needs an icon, since that is all a collapsed sidebar shows. A __link can also be a button.',
    ],
  },
  // AI & chat -----------------------------------------------------------------
  {
    slug: 'prompt',
    title: 'Prompt box',
    group: 'AI & chat',
    summary: 'The text box of an AI app: it grows with the text, holds attachments and tools, and its send button becomes a stop button.',
    tileLayout: 'full',
    variants: [
      {
        label: 'Prompt with tools',
        html: `<form class="og-prompt" style="max-width: 36rem">
  <div class="og-prompt__attachments">
    <span class="og-chip"><span>deploy-log.txt</span><button type="button" class="og-chip__remove" aria-label="Remove deploy-log.txt"></button></span>
  </div>
  <textarea class="og-prompt__input" rows="1" aria-label="Message" placeholder="Ask about your project" enterkeyhint="send"></textarea>
  <div class="og-prompt__tools">
    <button type="button" class="og-button og-button--ghost og-button--icon" aria-label="Attach a file">${SVG_PLUS}</button>
    <button type="button" class="og-button og-button--ghost" popovertarget="{id}-model" aria-haspopup="menu">Fast model</button>
    <button type="submit" class="og-button og-button--primary og-button--icon og-prompt__send"><span>Send</span><span>Stop</span></button>
  </div>
</form>
<div class="og-popover og-menu" id="{id}-model" popover role="menu" aria-label="Model">
  <button type="button" class="og-menu__item" role="menuitemradio" aria-checked="true">Fast model</button>
  <button type="button" class="og-menu__item" role="menuitemradio" aria-checked="false">Careful model</button>
</div>`,
        react: `import { useState } from 'react';
import { OgButton, OgChip, OgMenu, OgMenuItem, OgPrompt } from '@og-ui/react';

export function ChatPrompt({ send }: { send: (text: string, files: string[]) => void }) {
  const [files, setFiles] = useState(['deploy-log.txt']);
  const [model, setModel] = useState('Fast model');

  return (
    <OgPrompt
      placeholder="Ask about your project"
      onSend={(text) => send(text, files)}
      attachments={files.map((f) => (
        <OgChip key={f} removeLabel={\`Remove \${f}\`} onRemove={() => setFiles(files.filter((x) => x !== f))}>
          {f}
        </OgChip>
      ))}
    >
      <OgButton variant="ghost" icon aria-label="Attach a file"><PlusIcon /></OgButton>
      <OgMenu label="Model" trigger={<OgButton variant="ghost">{model}</OgButton>}>
        {['Fast model', 'Careful model'].map((m) => (
          <OgMenuItem key={m} radio checked={m === model} onClick={() => setModel(m)}>{m}</OgMenuItem>
        ))}
      </OgMenu>
    </OgPrompt>
  );
}`,
      },
      {
        label: 'Busy',
        html: `<form class="og-prompt" data-busy style="max-width: 36rem">
  <textarea class="og-prompt__input" rows="1" aria-label="Next message" placeholder="Write the next message" enterkeyhint="send"></textarea>
  <div class="og-prompt__tools">
    <button type="submit" class="og-button og-button--primary og-button--icon og-prompt__send"><span>Send</span><span>Stop</span></button>
  </div>
</form>`,
        react: `import { OgPrompt } from '@og-ui/react';

export function BusyPrompt({ busy, send, stop }: { busy: boolean; send: (text: string) => void; stop: () => void }) {
  return <OgPrompt placeholder="Write the next message" busy={busy} onSend={send} onStop={stop} />;
}`,
      },
    ],
    react: `import { OgPrompt } from '@og-ui/react';

<OgPrompt placeholder="Ask anything" busy={busy} onSend={send} onStop={stop}>
  {/* tools: buttons, chips, menus */}
</OgPrompt>`,
    keyboard: [
      'Enter sends. Shift+Enter adds a line. Enter that picks a word in an input method (Japanese, Chinese, Korean) never sends.',
      'An empty prompt does not send, unless something is attached.',
      'While busy, the same button reads Stop, so the focus stays on it. Enter does nothing, so you can write the next message.',
    ],
    notes: [
      'It is a real form: listen for submit, then call form.reset(). While the answer is coming set data-busy on the form and listen for og-stop.',
      'Without the script the button still submits and Enter adds a line. Browsers without field-sizing show three lines and a resize handle.',
      'Give the text box a name with aria-label; the placeholder is only a hint.',
    ],
  },
  {
    slug: 'message',
    title: 'Chat message',
    group: 'AI & chat',
    summary: 'A turn in a conversation: yours in a bubble, the assistant’s as full-width rich text, with actions and thinking and writing states.',
    tileLayout: 'full',
    variants: [
      {
        label: 'Conversation',
        html: `<div class="og-message-list" role="log" aria-label="Conversation" style="width: 100%; max-width: 40rem">
  <article class="og-message og-message--user" aria-label="You">
    <div class="og-message__main">
      <div class="og-message__body og-prose"><p>Why did the last deploy fail?</p></div>
    </div>
  </article>
  <article class="og-message" aria-label="Assistant">
    <span class="og-avatar og-avatar--sm" aria-hidden="true">A</span>
    <div class="og-message__main">
      <header class="og-message__header"><span class="og-message__name">Assistant</span><time class="og-message__time" datetime="09:41">09:41</time></header>
      <div class="og-message__body og-prose">
        <p>The build ran out of memory. Two ways to fix it:</p>
        <ul>
          <li>Give the build more memory.</li>
          <li>Split the bundle with <code>import()</code>.</li>
        </ul>
        <div class="og-code-block">
          <header class="og-code-block__header">
            <span class="og-code-block__title">Terminal</span>
            <button type="button" class="og-code-block__copy" data-og-copy>Copy</button>
          </header>
          <pre class="og-code-block__pre"><code>NODE_OPTIONS=--max-old-space-size=4096 pnpm build</code></pre>
        </div>
      </div>
      <footer class="og-message__actions">
        <button type="button" class="og-button og-button--ghost og-button--sm og-button--icon og-message__copy" data-og-copy="The build ran out of memory." aria-label="Copy answer"></button>
        <button type="button" class="og-button og-button--ghost og-button--sm og-button--icon" aria-label="Try again">${SVG_RETRY}</button>
      </footer>
    </div>
  </article>
</div>`,
        react: `import { OgAvatar, OgButton, OgCodeBlock, OgMessage, OgMessageList } from '@og-ui/react';

export function Conversation({ retry }: { retry: () => void }) {
  return (
    <OgMessageList>
      <OgMessage from="user">
        <p>Why did the last deploy fail?</p>
      </OgMessage>
      <OgMessage
        name="Assistant"
        time="09:41"
        avatar={<OgAvatar name="Assistant" size="sm" aria-hidden="true" />}
        copyText="The build ran out of memory."
        copyLabel="Copy answer"
        actions={
          <OgButton variant="ghost" size="sm" icon aria-label="Try again" onClick={retry}><RetryIcon /></OgButton>
        }
      >
        <p>The build ran out of memory. Two ways to fix it:</p>
        <ul>
          <li>Give the build more memory.</li>
          <li>Split the bundle with <code>import()</code>.</li>
        </ul>
        <OgCodeBlock title="Terminal" code="NODE_OPTIONS=--max-old-space-size=4096 pnpm build" />
      </OgMessage>
    </OgMessageList>
  );
}`,
      },
      {
        label: 'Thinking and writing',
        html: `<div class="og-message-list" role="log" aria-label="Conversation in progress" style="width: 100%; max-width: 40rem">
  <article class="og-message" aria-label="Assistant">
    <span class="og-avatar og-avatar--sm" aria-hidden="true">A</span>
    <div class="og-message__main">
      <header class="og-message__header"><span class="og-message__name">Assistant</span></header>
      <div class="og-status og-status--accent og-status--pulse" role="status"><span class="og-status__dot" aria-hidden="true"></span><span class="og-status__label">Thinking…</span></div>
    </div>
  </article>
  <article class="og-message" aria-label="Assistant">
    <span class="og-avatar og-avatar--sm" aria-hidden="true">A</span>
    <div class="og-message__main">
      <header class="og-message__header"><span class="og-message__name">Assistant</span></header>
      <div class="og-message__body og-prose" aria-busy="true"><p>The build ran out of memory while bundling</p></div>
    </div>
  </article>
</div>`,
        react: `import { OgMessage, OgMessageList } from '@og-ui/react';

export function Answer({ text, done }: { text: string; done: boolean }) {
  return (
    <OgMessageList>
      <OgMessage name="Assistant" status={done ? undefined : text ? 'streaming' : 'thinking'}>
        <p>{text}</p>
      </OgMessage>
    </OgMessageList>
  );
}`,
      },
    ],
    react: `import { OgMessage, OgMessageList } from '@og-ui/react';

<OgMessageList>
  <OgMessage from="user"><p>Why did the last deploy fail?</p></OgMessage>
  <OgMessage name="Assistant" status="thinking" />
</OgMessageList>`,
    keyboard: [
      'Tab reaches the action buttons, which are always visible, not only on hover.',
      'The list is a log: screen readers read a new message when they are free, without moving the focus.',
      'While the answer is being written, aria-busy on the body holds the reading back until it is complete. The caret and the pulse stand still under reduced motion.',
    ],
    notes: [
      'Put aria-label on each message to say who is speaking. The body takes og-prose, so rendered Markdown works as it is.',
      'Give data-og-copy the source text of the answer, for example its Markdown.',
      'Put agent steps between the header and the body (the steps prop in React).',
    ],
  },
  {
    slug: 'steps',
    title: 'Agent steps',
    group: 'AI & chat',
    summary: 'What an agent did and is doing: done, running, waiting for your approval or failed, with details that open.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Steps',
        html: `<ol class="og-steps" aria-label="What the agent did" aria-live="polite" style="width: 100%; max-width: 32rem">
  <li class="og-steps__item" data-status="done">
    <details>
      <summary class="og-steps__row" aria-atomic="true"><span class="og-steps__title">Read 3 files</span><span class="og-steps__state">Done in 1.2s</span></summary>
      <div class="og-steps__detail">schema.sql, routes.ts and deploy.yml</div>
    </details>
  </li>
  <li class="og-steps__item" data-status="failed">
    <div class="og-steps__row" aria-atomic="true"><span class="og-steps__title">Run the tests</span><span class="og-steps__state">Failed: 2 of 48</span></div>
  </li>
  <li class="og-steps__item" data-status="running">
    <div class="og-steps__row" aria-atomic="true"><span class="og-steps__title">Fix the date parser</span><span class="og-steps__state">Running</span></div>
  </li>
  <li class="og-steps__item" data-status="waiting" tabindex="-1">
    <details open>
      <summary class="og-steps__row" aria-atomic="true"><span class="og-steps__title">Run the database migration</span><span class="og-steps__state">Needs approval</span></summary>
      <div class="og-steps__detail">Adds a <code>due_at</code> column to 12,480 invoices.</div>
    </details>
    <div class="og-steps__actions">
      <button type="button" class="og-button og-button--primary og-button--sm" onclick="window.ogToast?.('Migration approved')">Approve</button>
      <button type="button" class="og-button og-button--ghost og-button--sm" onclick="window.ogToast?.('Migration declined')">Decline</button>
    </div>
  </li>
</ol>`,
        react: `import { useState } from 'react';
import { OgStep, OgSteps, type OgStepProps } from '@og-ui/react';

export function AgentRun() {
  const [migration, setMigration] = useState<OgStepProps['status']>('waiting');

  return (
    <OgSteps>
      <OgStep status="done" title="Read 3 files" state="Done in 1.2s">
        schema.sql, routes.ts and deploy.yml
      </OgStep>
      <OgStep status="failed" title="Run the tests" state="Failed: 2 of 48" />
      <OgStep status="running" title="Fix the date parser" />
      <OgStep
        status={migration}
        title="Run the database migration"
        defaultOpen
        onApprove={() => setMigration('running')}
        onDecline={() => setMigration('failed')}
      >
        Adds a <code>due_at</code> column to 12,480 invoices.
      </OgStep>
    </OgSteps>
  );
}`,
      },
    ],
    react: `import { OgStep, OgSteps } from '@og-ui/react';

<OgSteps>
  <OgStep status="done" title="Read 3 files" state="Done in 1.2s">schema.sql, routes.ts</OgStep>
  <OgStep status="waiting" title="Run the migration" onApprove={approve} onDecline={decline} />
</OgSteps>`,
    keyboard: [
      'Tab reaches each step that has details, and Enter or Space opens it. Approve and Decline come right after their step.',
      'After Approve or Decline the focus moves to the step, because its buttons go away. Give a waiting step tabindex="-1" for this.',
      'Every state has its own icon shape and is written out, so it never depends on colour. Changes are read out politely.',
    ],
    notes: [
      'Set data-status to done, running, waiting or failed, and update the text in __state with it. The actions hide themselves once the step is not waiting.',
      'For progress through a fixed set of stages, such as a checkout, use the stepper.',
    ],
  },
  // Motion & layout ----------------------------------------------------------------
  {
    slug: 'marquee',
    title: 'Marquee',
    group: 'Motion & layout',
    summary: 'An endless row of testimonials, logos or cards. Pauses on hover and focus, rests under reduced motion.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Testimonial cards with a pause button',
        html: `<div style="display: grid; gap: 0.875rem; width: 100%">
  <div class="og-marquee" id="{id}-row" style="--og-marquee-duration: 28s">
    <ul class="og-marquee__track">
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Maya Chen" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Maya Chen</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Design Lead</span></div>
          </div>
          <p class="og-card__description">“Switched our entire product suite to Claymorphism in one afternoon.”</p>
        </article>
      </li>
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-2.jpg" alt="Jordan Brooks" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Jordan Brooks</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Staff Engineer</span></div>
          </div>
          <p class="og-card__description">“Zero runtime CSS and native dialogs out of the box.”</p>
        </article>
      </li>
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="Elena Rossi" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Elena Rossi</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Product Designer</span></div>
          </div>
          <p class="og-card__description">“Liquid glass and Aurora look effortlessly crisp.”</p>
        </article>
      </li>
    </ul>
    <ul class="og-marquee__track" aria-hidden="true">
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Maya Chen</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Design Lead</span></div>
          </div>
          <p class="og-card__description">“Switched our entire product suite to Claymorphism in one afternoon.”</p>
        </article>
      </li>
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-2.jpg" alt="" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Jordan Brooks</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Staff Engineer</span></div>
          </div>
          <p class="og-card__description">“Zero runtime CSS and native dialogs out of the box.”</p>
        </article>
      </li>
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Elena Rossi</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Product Designer</span></div>
          </div>
          <p class="og-card__description">“Liquid glass and Aurora look effortlessly crisp.”</p>
        </article>
      </li>
    </ul>
  </div>
  <div><button type="button" class="og-button og-button--sm" data-og-pause="{id}-row" aria-pressed="false">Pause</button></div>
</div>`,
        react: `import { useState } from 'react';
import { OgButton, OgCard, OgMarquee } from '@og-ui/react';

export function TestimonialsMarquee() {
  const [paused, setPaused] = useState(false);
  const quotes = [
    { name: 'Maya Chen', quote: 'Switched our entire product suite to Claymorphism in one afternoon.' },
    { name: 'Jordan Brooks', quote: 'Zero runtime CSS and native dialogs out of the box.' },
    { name: 'Elena Rossi', quote: 'Liquid glass and Aurora look effortlessly crisp.' },
  ];

  return (
    <div style={{ display: 'grid', gap: '0.875rem', width: '100%' }}>
      <OgMarquee
        duration={28}
        paused={paused}
        items={quotes.map((q) => (
          <OgCard key={q.name} style={{ width: '16rem' }} title={q.name} description={q.quote} />
        ))}
      />
      <div>
        <OgButton size="sm" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? 'Resume' : 'Pause'}
        </OgButton>
      </div>
    </div>
  );
}`,
      },
      {
        label: 'Logos row',
        html: `<div class="og-marquee" style="--og-marquee-duration: 22s; width: 100%">
  <ul class="og-marquee__track">
    <li><span class="og-badge og-badge--1">Acme Ltd</span></li>
    <li><span class="og-badge og-badge--2">Northwind</span></li>
    <li><span class="og-badge og-badge--3">Globex</span></li>
    <li><span class="og-badge og-badge--4">Initech</span></li>
    <li><span class="og-badge og-badge--5">Helios</span></li>
    <li><span class="og-badge og-badge--6">Studio Nord</span></li>
  </ul>
  <ul class="og-marquee__track" aria-hidden="true">
    <li><span class="og-badge og-badge--1">Acme Ltd</span></li>
    <li><span class="og-badge og-badge--2">Northwind</span></li>
    <li><span class="og-badge og-badge--3">Globex</span></li>
    <li><span class="og-badge og-badge--4">Initech</span></li>
    <li><span class="og-badge og-badge--5">Helios</span></li>
    <li><span class="og-badge og-badge--6">Studio Nord</span></li>
  </ul>
</div>`,
        react: `import { OgBadge, OgMarquee } from '@og-ui/react';

const CLIENTS = ['Acme Ltd', 'Northwind', 'Globex', 'Initech', 'Helios', 'Studio Nord'];

export function LogosMarquee() {
  return (
    <OgMarquee
      duration={22}
      items={CLIENTS.map((c, i) => (
        <OgBadge key={c} variant={((i % 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6}>
          {c}
        </OgBadge>
      ))}
    />
  );
}`,
      },
    ],
    tileHtml: `<div class="og-marquee" style="--og-marquee-duration: 20s; width: 100%">
  <ul class="og-marquee__track">
    <li><span class="og-badge og-badge--1">Acme Ltd</span></li>
    <li><span class="og-badge og-badge--2">Northwind</span></li>
    <li><span class="og-badge og-badge--3">Globex</span></li>
    <li><span class="og-badge og-badge--4">Studio Nord</span></li>
  </ul>
  <ul class="og-marquee__track" aria-hidden="true">
    <li><span class="og-badge og-badge--1">Acme Ltd</span></li>
    <li><span class="og-badge og-badge--2">Northwind</span></li>
    <li><span class="og-badge og-badge--3">Globex</span></li>
    <li><span class="og-badge og-badge--4">Studio Nord</span></li>
  </ul>
</div>`,
    react: `import { OgMarquee, OgBadge, OgButton } from '@og-ui/react';

const [paused, setPaused] = useState(false);
<OgMarquee duration={24} paused={paused} items={clients.map((c) => <OgBadge key={c}>{c}</OgBadge>)} />
<OgButton size="sm" aria-pressed={paused} onClick={() => setPaused(!paused)}>Pause</OgButton>`,
    keyboard: [
      'The row stops while the pointer is over it or focus is inside it, so links in it can be read and used.',
      'Moving content that runs past 5 seconds needs a way to stop it (WCAG 2.2.2): add a pause button with data-og-pause="<marquee id>".',
      'The second track is a copy for the loop with aria-hidden="true", so screen readers read the items once.',
      'Under prefers-reduced-motion it does not move: the items wrap onto lines.',
    ],
  },
  {
    slug: 'ticker',
    title: 'Number ticker',
    group: 'Motion & layout',
    summary: 'A figure that counts up once when it scrolls into view. Keeps prefixes, units and separators.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'KPI figures',
        html: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 1rem; width: 100%">
  <article class="og-card">
    <span class="og-label">Monthly revenue</span>
    <span class="og-ticker" data-og-ticker style="font-size: 1.75rem; font-weight: 700">$12,800</span>
    <span class="og-badge og-badge--success">+14.2%</span>
  </article>
  <article class="og-card">
    <span class="og-label">Uptime SLA</span>
    <span class="og-ticker" data-og-ticker style="font-size: 1.75rem; font-weight: 700">99.9%</span>
    <span class="og-badge og-badge--accent">Global</span>
  </article>
  <article class="og-card">
    <span class="og-label">WCAG AA pairs</span>
    <span class="og-ticker" data-og-ticker style="font-size: 1.75rem; font-weight: 700">420 pairs</span>
    <span class="og-badge og-badge--3">Verified</span>
  </article>
</div>`,
        react: `import { OgBadge, OgCard, OgTicker } from '@og-ui/react';

export function KpiTickers() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(11rem, 1fr))', gap: '1rem', width: '100%' }}>
      <OgCard>
        <span className="og-label">Monthly revenue</span>
        <OgTicker style={{ fontSize: '1.75rem', fontWeight: 700 }}>$12,800</OgTicker>
        <OgBadge variant="success">+14.2%</OgBadge>
      </OgCard>
      <OgCard>
        <span className="og-label">Uptime SLA</span>
        <OgTicker from={90} style={{ fontSize: '1.75rem', fontWeight: 700 }}>99.9%</OgTicker>
        <OgBadge variant="accent">Global</OgBadge>
      </OgCard>
    </div>
  );
}`,
      },
    ],
    react: `import { OgTicker } from '@og-ui/react';

<OgTicker>$12,800</OgTicker>
<OgTicker from={90}>99.9%</OgTicker>`,
    keyboard: [
      'The markup holds the final figure: that is what shows without script, under prefers-reduced-motion and to screen readers.',
      'It counts once (1.2 s, easing out) and then rests; it never loops.',
    ],
  },
  {
    slug: 'spotlight',
    title: 'Spotlight',
    group: 'Motion & layout',
    summary: 'A soft accent light that follows the pointer across a card or any surface.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Cards (move the pointer over them)',
        html: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; width: 100%">
  <article class="og-card og-spotlight">
    <img class="og-card__media" src="/images/studio-workspace.jpg" alt="Minimalist sunlit design studio workspace" />
    <header class="og-card__header">
      <span class="og-badge og-badge--accent" style="align-self: flex-start">Theme contract</span>
      <h3 class="og-card__title">Seven themes, one CSS API</h3>
      <p class="og-card__description">One attribute switches every component surface, shadow and motion curve.</p>
    </header>
  </article>
  <article class="og-card og-spotlight">
    <img class="og-card__media" src="/images/architecture-minimal.jpg" alt="Minimalist concrete and curved glass pavilion" />
    <header class="og-card__header">
      <span class="og-badge og-badge--3" style="align-self: flex-start">Zero runtime</span>
      <h3 class="og-card__title">7 KB of progressive script</h3>
      <p class="og-card__description">Menus, tabs, sliders and toasts work natively; CSS handles the rest.</p>
    </header>
  </article>
</div>`,
        react: `import { OgCard } from '@og-ui/react';

export function SpotlightCards() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))', gap: '1rem', width: '100%' }}>
      <OgCard
        spotlight
        media={<img className="og-card__media" src="/images/studio-workspace.jpg" alt="Studio workspace" />}
        title="Seven themes, one CSS API"
        description="One attribute switches every component surface, shadow and motion curve."
      />
      <OgCard
        spotlight
        media={<img className="og-card__media" src="/images/architecture-minimal.jpg" alt="Minimalist architecture" />}
        title="7 KB of progressive script"
        description="Menus, tabs, sliders and toasts work natively; CSS handles the rest."
      />
    </div>
  );
}`,
      },
    ],
    tileHtml: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 0.75rem; width: 100%">
  <article class="og-card og-spotlight">
    <h3 class="og-card__title">Seven themes</h3>
    <p class="og-card__description">One attribute switches every component.</p>
  </article>
  <article class="og-card og-spotlight">
    <h3 class="og-card__title">7 KB script</h3>
    <p class="og-card__description">Menus, tabs, sliders and toasts.</p>
  </article>
</div>`,
    react: `import { OgCard } from '@og-ui/react';

<OgCard spotlight title="Seven themes" description="One attribute switches every component." />`,
    keyboard: [
      'Decoration only: it follows a mouse or pen, never touch. Keyboard users get the normal focus ring.',
      'Add og-spotlight to any surface (a button, a table wrap); it needs og-ui.js running.',
    ],
  },
  {
    slug: 'beam',
    title: 'Border beam',
    group: 'Motion & layout',
    summary: 'A light that travels round a border in the accent colour, for the one thing a page wants noticed.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Pricing tier',
        html: `<article class="og-card og-beam" style="max-width: 21rem">
  <img class="og-card__media" src="/images/abstract-glass.jpg" alt="Sculptural translucent glass spheres" />
  <header class="og-card__header">
    <div style="display: flex; align-items: center; justify-content: space-between">
      <h3 class="og-card__title">Team Pro</h3>
      <span class="og-badge og-badge--accent og-badge--solid">Most popular</span>
    </div>
    <p class="og-card__description">$29 / month · 10 seats &amp; custom themes</p>
  </header>
  <footer class="og-card__footer"><button type="button" class="og-button og-button--primary og-button--block og-button--shine">Choose Team Pro</button></footer>
</article>`,
        react: `import { OgBadge, OgButton, OgCard } from '@og-ui/react';

export function FeaturedPricingCard() {
  return (
    <OgCard
      beam
      style={{ maxWidth: '21rem' }}
      media={<img className="og-card__media" src="/images/abstract-glass.jpg" alt="Translucent glass" />}
      title="Team Pro"
      description="$29 / month · 10 seats & custom themes"
      footer={<OgButton variant="primary" block shine>Choose Team Pro</OgButton>}
    >
      <OgBadge variant="accent" solid>Most popular</OgBadge>
    </OgCard>
  );
}`,
      },
    ],
    tileHtml: `<article class="og-card og-beam" style="width: 100%">
  <header class="og-card__header">
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem">
      <h3 class="og-card__title">Team Pro</h3>
      <span class="og-badge og-badge--accent og-badge--solid">Popular</span>
    </div>
    <p class="og-card__description">$29 a month for 10 seats</p>
  </header>
  <footer class="og-card__footer"><button type="button" class="og-button og-button--primary og-button--block">Choose Team</button></footer>
</article>`,
    react: `import { OgCard } from '@og-ui/react';

<OgCard beam title="Team Pro" description="$29 a month for 10 seats" />`,
    keyboard: [
      'Decoration only; it adds nothing for screen readers.',
      'It loops, so keep it to one element a page. Under prefers-reduced-motion the light rests on the top edge.',
    ],
  },
  {
    slug: 'bento',
    title: 'Bento grid',
    group: 'Motion & layout',
    summary: 'A feature grid of unequal tiles: wide, tall and large cards on four columns, adapting cleanly to container width.',
    tileLayout: 'full',
    variants: [
      {
        label: 'Features',
        html: `<div class="og-bento" style="width: 100%">
  <article class="og-card og-bento__item og-bento__item--large og-spotlight">
    <img class="og-card__media" src="/images/abstract-glass.jpg" alt="Sculptural translucent glass spheres" />
    <header class="og-card__header">
      <span class="og-badge og-badge--accent" style="align-self: flex-start">7 Design Systems</span>
      <h3 class="og-card__title">Seven themes, one markup</h3>
      <p class="og-card__description">Clean SaaS, Glassmorphism 2.0, Liquid glass, Neumorphism, Claymorphism, Neubrutalism and Aurora — switchable with one attribute.</p>
    </header>
    <footer class="og-card__footer" style="margin-top: auto">
      <button type="button" class="og-button og-button--primary og-button--sm">Explore themes</button>
    </footer>
  </article>
  <article class="og-card og-bento__item og-bento__item--wide">
    <img class="og-card__media" src="/images/hero-mountain.jpg" alt="Nordic mountain landscape under twilight sky" style="aspect-ratio: 21 / 9" />
    <header class="og-card__header">
      <h3 class="og-card__title">Light, dark and any backdrop</h3>
      <p class="og-card__description">Follows OS preference or data-og-mode, with built-in photo, grid, dot and grain backdrops.</p>
    </header>
  </article>
  <article class="og-card og-bento__item">
    <header class="og-card__header">
      <h3 class="og-card__title">AA contrast</h3>
      <p class="og-card__description"><strong style="font-size: 1.375rem; color: var(--og-color-text)"><span class="og-ticker" data-og-ticker>420</span></strong> pairs verified.</p>
    </header>
    <progress class="og-progress" value="100" max="100" aria-label="WCAG AA contrast coverage"></progress>
  </article>
  <article class="og-card og-bento__item">
    <header class="og-card__header">
      <h3 class="og-card__title">Built for teams</h3>
      <p class="og-card__description">Any --og-accent re-tints every theme.</p>
    </header>
    <div class="og-avatar-group" style="margin-top: auto">
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Maya Chen" /></span>
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-2.jpg" alt="Lucas Weber" /></span>
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="Elena Rossi" /></span>
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-4.jpg" alt="Noah Kim" /></span>
    </div>
  </article>
</div>`,
        react: `import { OgAvatar, OgAvatarGroup, OgBento, OgBentoItem, OgButton, OgProgress } from '@og-ui/react';

export function FeatureBento() {
  return (
    <OgBento>
      <OgBentoItem
        size="large"
        spotlight
        media={<img className="og-card__media" src="/images/abstract-glass.jpg" alt="Glass spheres" />}
        title="Seven themes, one markup"
        description="Clean, glass, liquid glass, neumorphism, clay, brutal and aurora."
        footer={<OgButton variant="primary" size="sm">Explore themes</OgButton>}
      />
      <OgBentoItem size="wide" title="Light and dark" description="Follows OS preference or data-og-mode." />
      <OgBentoItem title="AA contrast" description="420 pairs verified.">
        <OgProgress value={100} aria-label="WCAG AA contrast coverage" />
      </OgBentoItem>
      <OgBentoItem title="Built for teams" description="Any --og-accent re-tints every theme.">
        <OgAvatarGroup>
          <OgAvatar name="Maya Chen" src="/images/avatar-1.jpg" size="sm" />
          <OgAvatar name="Lucas Weber" src="/images/avatar-2.jpg" size="sm" />
          <OgAvatar name="Elena Rossi" src="/images/avatar-3.jpg" size="sm" />
        </OgAvatarGroup>
      </OgBentoItem>
    </OgBento>
  );
}`,
      },
    ],
    react: `import { OgBento, OgBentoItem } from '@og-ui/react';

<OgBento>
  <OgBentoItem size="large" spotlight title="Seven themes, one markup">
    <img className="og-card__media" src="/images/abstract-glass.jpg" alt="Glass spheres" />
    Clean, glass, liquid glass, neumorphism, clay, brutal and aurora.
  </OgBentoItem>
  <OgBentoItem size="wide" title="Light and dark" />
  <OgBentoItem title="AA contrast" />
  <OgBentoItem title="Any accent" />
</OgBento>`,
    keyboard: ['Tiles keep source order for screen readers and the keyboard; grid-auto-flow: dense only fills visual gaps, so write tiles in reading order.'],
  },

  // Site & pages -------------------------------------------------------------
  {
    slug: 'navbar',
    title: 'Navbar',
    group: 'Site & pages',
    summary: 'A header with brand, links and actions. Below 48rem the links fold into a drawer behind a menu button.',
    tileLayout: 'full',
    variants: [
      {
        label: 'Navbar with a drawer for small screens',
        html: `<header class="og-navbar" style="width: 100%">
  <a class="og-navbar__brand" href="#">Acme UI</a>
  <nav class="og-navbar__links" aria-label="Primary">
    <a class="og-navbar__link" href="#" aria-current="page">Components</a>
    <a class="og-navbar__link" href="#">Themes</a>
    <a class="og-navbar__link" href="#">Install</a>
  </nav>
  <div class="og-navbar__actions"><button type="button" class="og-button og-button--primary og-button--sm">Get started</button></div>
  <button type="button" class="og-button og-button--icon og-navbar__toggle" data-og-open="{id}-menu" aria-label="Open menu">${SVG_MENU}</button>
</header>
<dialog class="og-drawer" id="{id}-menu" aria-labelledby="{id}-menu-t">
  <div class="og-dialog__header"><h2 class="og-dialog__title" id="{id}-menu-t">Menu</h2><button type="button" class="og-dialog__close" data-og-close aria-label="Close menu"></button></div>
  <div class="og-dialog__body" style="display: grid; gap: 0.5rem">
    <a class="og-navbar__link" href="#" aria-current="page">Components</a>
    <a class="og-navbar__link" href="#">Themes</a>
    <a class="og-navbar__link" href="#">Install</a>
  </div>
</dialog>`,
        react: `import { OgButton, OgNavbar } from '@og-ui/react';

export function SiteHeader() {
  return (
    <OgNavbar
      sticky
      brand="Acme UI"
      links={[
        { href: '/components', label: 'Components', current: true },
        { href: '/themes', label: 'Themes' },
        { href: '/install', label: 'Install' },
      ]}
      actions={<OgButton variant="primary" size="sm">Get started</OgButton>}
      menuId="site-menu"
    />
  );
}`,
      },
    ],
    react: `import { OgButton, OgNavbar } from '@og-ui/react';

<OgNavbar
  sticky
  brand="Acme UI"
  links={[{ href: '/components', label: 'Components', current: true }, { href: '/themes', label: 'Themes' }]}
  actions={<OgButton variant="primary" size="sm">Get started</OgButton>}
  menuId="site-menu"
/>`,
    keyboard: [
      'Links are real <a> elements in a <nav aria-label="Primary">; the current page carries aria-current="page".',
      'The menu button opens a native drawer: focus is trapped, Esc closes it and focus returns to the button.',
    ],
    notes: ['Put the same links in the drawer; the navbar does not clone them. A second <nav> on the page needs its own aria-label.'],
  },
  {
    slug: 'footer',
    title: 'Footer',
    group: 'Site & pages',
    summary: 'A brand line, groups of links and a legal line. Link underlines draw in on hover.',
    tileLayout: 'full',
    variants: [
      {
        label: 'Footer',
        html: `<footer class="og-footer" style="width: 100%">
  <div class="og-footer__brand"><strong>Acme UI</strong><p>One component library, seven design themes.</p></div>
  <nav class="og-footer__group" aria-label="Docs">
    <h2 class="og-footer__heading">Docs</h2>
    <a class="og-footer__link" href="#">Components</a>
    <a class="og-footer__link" href="#">Theming</a>
  </nav>
  <nav class="og-footer__group" aria-label="Community">
    <h2 class="og-footer__heading">Community</h2>
    <a class="og-footer__link" href="#">GitHub</a>
    <a class="og-footer__link" href="#">npm</a>
  </nav>
  <p class="og-footer__legal">© 2026 Acme Inc. MIT licensed.</p>
</footer>`,
        react: `import { OgFooter } from '@og-ui/react';

export function SiteFooter() {
  return (
    <OgFooter
      brand="Acme UI"
      tagline="One component library, seven design themes."
      groups={[
        {
          heading: 'Docs',
          links: [
            { href: '/components', label: 'Components' },
            { href: '/theming', label: 'Theming' },
          ],
        },
        {
          heading: 'Community',
          links: [
            { href: '/github', label: 'GitHub' },
            { href: '/npm', label: 'npm' },
          ],
        },
      ]}
      legal="© 2026 Acme Inc. MIT licensed."
    />
  );
}`,
      },
    ],
    react: `import { OgFooter } from '@og-ui/react';

<OgFooter
  brand="Acme UI"
  tagline="One component library, seven design themes."
  groups={[{ heading: 'Docs', links: [{ href: '/components', label: 'Components' }] }]}
  legal="© 2026 Acme Inc. MIT licensed."
/>`,
    keyboard: ['Each group is a <nav> named by its heading (aria-label); links are plain anchors in tab order.'],
  },
  {
    slug: 'section',
    title: 'Section header',
    group: 'Site & pages',
    summary: 'An eyebrow, a heading and a lead line for the top of a page section. --hero makes the title large; --glow adds a soft accent light.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Section header',
        html: `<section class="og-section" aria-labelledby="{id}-t" style="width: 100%; padding-block: 1rem">
  <header class="og-section__header">
    <p class="og-section__eyebrow">Platform</p>
    <h2 class="og-section__title" id="{id}-t">Built for modern teams</h2>
    <p class="og-section__lead">Ship cohesive interfaces across every surface, breakpoint and theme without duplicating CSS.</p>
  </header>
</section>`,
        react: `import { OgSection } from '@og-ui/react';

export function PlatformSection() {
  return (
    <OgSection
      eyebrow="Platform"
      title="Built for modern teams"
      lead="Ship cohesive interfaces across every surface, breakpoint and theme."
    />
  );
}`,
      },
      {
        label: 'Hero, centred, with glow',
        html: `<section class="og-section og-section--hero og-section--center og-section--glow" aria-labelledby="{id}-h" style="width: 100%">
  <header class="og-section__header">
    <p class="og-section__eyebrow">Components</p>
    <h1 class="og-section__title" id="{id}-h">Build once, wear any theme</h1>
    <p class="og-section__lead">One attribute restyles every component.</p>
  </header>
</section>`,
        react: `import { OgSection } from '@og-ui/react';

export function HeroSection() {
  return (
    <OgSection
      hero
      center
      glow
      headingLevel={1}
      eyebrow="Components"
      title="Build once, wear any theme"
      lead="One attribute restyles every component."
    />
  );
}`,
      },
    ],
    react: `import { OgSection } from '@og-ui/react';

<OgSection hero center glow headingLevel={1} eyebrow="Components" title="Build once, wear any theme" lead="One attribute restyles every component.">
  {/* page content */}
</OgSection>`,
    keyboard: ['The section is labelled by its heading (aria-labelledby). Use one h1 per page and h2 for the rest.'],
  },
  {
    slug: 'prose',
    title: 'Prose',
    group: 'Site & pages',
    summary: 'Styles bare HTML (headings, lists, quotes, code) inside og-prose, plus og-link for a themed text link.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Article text',
        html: `<article class="og-prose">
  <h3>Why one contract</h3>
  <p>Every component reads <code>--og-*</code> variables, so a theme is a file, not a fork. Read the <a href="#">theme guide</a> to add your own.</p>
  <ul><li>No raw colours in components</li><li>Seven themes, light and dark</li></ul>
  <blockquote>Change one attribute and the whole page follows.</blockquote>
</article>`,
        react: `import { OgProse, OgTextLink } from '@og-ui/react';

export function ArticleProse() {
  return (
    <OgProse>
      <h3>Why one contract</h3>
      <p>
        Every component reads <code>--og-*</code> variables, so a theme is a file, not a fork. Read the{' '}
        <OgTextLink href="/docs/theming">theme guide</OgTextLink> to add your own.
      </p>
      <ul>
        <li>No raw colours in components</li>
        <li>Seven themes, light and dark</li>
      </ul>
      <blockquote>Change one attribute and the whole page follows.</blockquote>
    </OgProse>
  );
}`,
      },
    ],
    react: `import { OgProse, OgTextLink } from '@og-ui/react';

<OgProse>
  <h2>Heading</h2>
  <p>Text with a <OgTextLink href="/docs">link</OgTextLink>.</p>
</OgProse>`,
    keyboard: ['Links keep their underline so they are not told apart by colour alone; focus uses the shared focus ring.'],
  },
  {
    slug: 'timeline',
    title: 'Timeline',
    group: 'Site & pages',
    summary: 'A vertical list of dated steps for changelogs, milestones and roadmaps. Add data-og-timeline-progress to fill the accent line on scroll.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Release changelog',
        html: `<ol class="og-timeline" data-og-timeline-progress>
  <li class="og-timeline__item" aria-current="step">
    <span class="og-timeline__marker" aria-hidden="true"></span>
    <time class="og-timeline__time" datetime="2026-10">Oct 2026 · v2.4</time>
    <div class="og-timeline__content">
      <div class="og-timeline__head">
        <div>
          <h3 class="og-timeline__title">Multi-surface token engine</h3>
          <p class="og-timeline__sub">Design Platform <span class="og-badge og-badge--accent">Latest</span></p>
        </div>
      </div>
      <ul class="og-timeline__list">
        <li>Introduced raised, inset and overlay surface primitives across all 7 themes.</li>
        <li>Added automated WCAG 2.2 AA contrast verification for 420 colour pairs.</li>
        <li>Published standalone React wrappers with full keyboard navigation.</li>
      </ul>
    </div>
  </li>
  <li class="og-timeline__item">
    <span class="og-timeline__marker" aria-hidden="true"></span>
    <time class="og-timeline__time" datetime="2026-06">Jun 2026 · v2.0</time>
    <div class="og-timeline__content">
      <div class="og-timeline__head">
        <div>
          <h3 class="og-timeline__title">Native dialog &amp; popover layer</h3>
          <p class="og-timeline__sub">Core Runtime <span class="og-badge">Release</span></p>
        </div>
      </div>
      <p class="og-timeline__body">Replaced custom portals with native HTML dialog and popover APIs for zero-overhead focus trapping.</p>
    </div>
  </li>
</ol>`,
        react: `import { OgTimeline } from '@og-ui/react';

export function ReleaseTimeline() {
  return (
    <OgTimeline
      progress
      items={[
        {
          time: 'Oct 2026 · v2.4',
          dateTime: '2026-10',
          current: true,
          title: 'Multi-surface token engine',
          subtitle: 'Design Platform',
          badge: 'Latest',
          points: [
            'Introduced raised, inset and overlay surface primitives across all 7 themes.',
            'Added automated WCAG 2.2 AA contrast verification.',
          ],
        },
        {
          time: 'Jun 2026 · v2.0',
          dateTime: '2026-06',
          title: 'Native dialog & popover layer',
          subtitle: 'Core Runtime',
          badge: 'Release',
          body: 'Replaced custom portals with native HTML dialog and popover APIs.',
        },
      ]}
    />
  );
}`,
      },
      {
        label: 'Horizontal milestones',
        html: `<ol class="og-timeline og-timeline--horizontal" data-og-timeline-auto="2600">
  <li class="og-timeline__item" aria-current="step">
    <span class="og-timeline__marker" aria-hidden="true"></span>
    <time class="og-timeline__time">Step 01</time>
    <div class="og-timeline__content">
      <h3 class="og-timeline__title">Initialize tokens</h3>
      <p class="og-timeline__body">Run <code>npx @og-ui/cli init</code> to scaffold base variables.</p>
    </div>
  </li>
  <li class="og-timeline__item">
    <span class="og-timeline__marker" aria-hidden="true"></span>
    <time class="og-timeline__time">Step 02</time>
    <div class="og-timeline__content">
      <h3 class="og-timeline__title">Add components</h3>
      <p class="og-timeline__body">Copy CSS primitives or standalone <code>&lt;Og*&gt;</code> React wrappers.</p>
    </div>
  </li>
  <li class="og-timeline__item">
    <span class="og-timeline__marker" aria-hidden="true"></span>
    <time class="og-timeline__time">Step 03</time>
    <div class="og-timeline__content">
      <h3 class="og-timeline__title">Switch themes</h3>
      <p class="og-timeline__body">Toggle <code>data-og-theme</code> on any container or root element.</p>
    </div>
  </li>
</ol>`,
        react: `import { OgTimeline } from '@og-ui/react';

export function SetupTimeline() {
  return (
    <OgTimeline
      orientation="horizontal"
      autoPlay
      items={[
        { time: 'Step 01', current: true, title: 'Initialize tokens', body: 'Run npx @og-ui/cli init to scaffold base variables.' },
        { time: 'Step 02', title: 'Add components', body: 'Copy CSS primitives or standalone <Og*> React wrappers.' },
        { time: 'Step 03', title: 'Switch themes', body: 'Toggle data-og-theme on any container or root element.' },
      ]}
    />
  );
}`,
      },
    ],
    react: `import { OgTimeline } from '@og-ui/react';

<OgTimeline
  progress
  items={[
    {
      time: 'Oct 2026 · v2.4',
      dateTime: '2026-10',
      current: true,
      title: 'Multi-surface token engine',
      subtitle: 'Design Platform',
      badge: 'Latest',
      points: ['Introduced surface primitives.', 'Verified WCAG 2.2 AA pairs.'],
    },
  ]}
/>`,
    keyboard: [
      'It is an ordered list, so screen readers announce the position. The marker is decoration (aria-hidden); aria-current="step" marks the active milestone.',
      'With data-og-timeline-progress the line and markers follow the scroll position; under reduced motion, or without JavaScript, the line shows filled and nothing moves.',
    ],
    notes: ['Give any logo an alt (the organization name) and its real width and height. The frame contains it, so any aspect ratio works.'],
  },
  {
    slug: 'carousel',
    title: 'Carousel',
    group: 'Site & pages',
    summary: 'Scroll-snap slides with previous/next buttons, dots and optional autoplay. Swipe and the keyboard work without JavaScript.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Carousel',
        html: `<div class="og-carousel" data-og-carousel role="region" aria-roledescription="carousel" aria-label="Highlights" style="width: 100%; max-width: 28rem">
  <div class="og-carousel__track" tabindex="0" aria-label="Highlights slides">
    <div class="og-carousel__slide" role="group" aria-roledescription="slide" aria-label="1 of 3"><article class="og-card og-card--tint-1"><h3 class="og-card__title">Seven themes</h3><p class="og-card__description">One attribute switches the whole page.</p></article></div>
    <div class="og-carousel__slide" role="group" aria-roledescription="slide" aria-label="2 of 3"><article class="og-card og-card--tint-2"><h3 class="og-card__title">Native elements</h3><p class="og-card__description">Dialog, popover and details do the work.</p></article></div>
    <div class="og-carousel__slide" role="group" aria-roledescription="slide" aria-label="3 of 3"><article class="og-card og-card--tint-3"><h3 class="og-card__title">AI-ready</h3><p class="og-card__description">An MCP server lists every component.</p></article></div>
  </div>
  <div class="og-carousel__controls">
    <button type="button" class="og-button og-button--icon" data-og-carousel-prev aria-label="Previous slide">${SVG_CHEVRON_LEFT}</button>
    <div class="og-carousel__dots">
      <button type="button" class="og-carousel__dot" aria-label="Slide 1" aria-current="true"></button>
      <button type="button" class="og-carousel__dot" aria-label="Slide 2" aria-current="false"></button>
      <button type="button" class="og-carousel__dot" aria-label="Slide 3" aria-current="false"></button>
    </div>
    <button type="button" class="og-button og-button--icon" data-og-carousel-next aria-label="Next slide">${SVG_CHEVRON_RIGHT}</button>
  </div>
</div>`,
        react: `import { OgCard, OgCarousel } from '@og-ui/react';

export function HighlightsCarousel() {
  return (
    <OgCarousel
      label="Highlights"
      slides={[
        <OgCard key="1" tint={1} title="Seven themes" description="One attribute switches the whole page." />,
        <OgCard key="2" tint={2} title="Native elements" description="Dialog, popover and details do the work." />,
        <OgCard key="3" tint={3} title="AI-ready" description="An MCP server lists every component." />,
      ]}
    />
  );
}`,
      },
    ],
    react: `import { OgCarousel } from '@og-ui/react';

<OgCarousel label="Highlights" slides={[<Card1 />, <Card2 />, <Card3 />]} />
// autoplay={5000} adds a pause button and stops on hover, focus and reduced motion`,
    keyboard: [
      'The track is focusable (tabindex="0"): arrow keys scroll it. Previous, next and the dots are buttons.',
      'Autoplay is off unless you set data-og-autoplay; when on it pauses on hover and focus, never runs under reduced motion, and the pause button has aria-pressed.',
    ],
    notes: ['Prefer a manual carousel. Auto-advancing content is hard to read; use autoplay only for decoration.'],
  },
  {
    slug: 'frame',
    title: 'Frame',
    group: 'Site & pages',
    summary: 'A framed screenshot: plain, with a browser bar, or a phone bezel. A linked frame lifts and zooms on hover.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Browser',
        html: `<figure class="og-frame og-frame--browser" style="width: 100%; max-width: 26rem"><img src="/images/studio-workspace.jpg" alt="A studio desk with a laptop and notes" width="640" height="400" /></figure>`,
        react: `import { OgFrame } from '@og-ui/react';

export function BrowserFrame() {
  return (
    <OgFrame variant="browser" style={{ width: '100%', maxWidth: '26rem' }}>
      <img src="/images/studio-workspace.jpg" alt="A studio desk with a laptop and notes" width={640} height={400} />
    </OgFrame>
  );
}`,
      },
      {
        label: 'Phone',
        html: `<figure class="og-frame og-frame--phone"><img src="/images/hero-mountain.jpg" alt="A mountain ridge at dawn" width="400" height="640" style="aspect-ratio: 9 / 16; object-fit: cover" /></figure>`,
        react: `import { OgFrame } from '@og-ui/react';

export function PhoneFrame() {
  return (
    <OgFrame variant="phone">
      <img src="/images/hero-mountain.jpg" alt="A mountain ridge at dawn" width={400} height={640} />
    </OgFrame>
  );
}`,
      },
    ],
    react: `import { OgFrame } from '@og-ui/react';

<OgFrame variant="browser"><img src="/images/studio-workspace.jpg" alt="The dashboard" width={1440} height={900} /></OgFrame>
<OgFrame variant="phone" href="/showcase"><img src="/images/hero-mountain.jpg" alt="Mobile screen" width={430} height={907} /></OgFrame>`,
    keyboard: ['A frame with href is one link (focus ring on the frame); the image alt text is its name.'],
  },
  {
    slug: 'hover-list',
    title: 'Hover image list',
    group: 'Site & pages',
    summary: 'Rows with a title, tags and a link. A preview image follows the pointer; the keyboard gets it beside the focused row and touch screens a thumbnail.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Project list',
        html: `<div class="og-hover-list" data-og-hover-list>
  <ul class="og-hover-list__items">
    <li class="og-hover-list__item">
      <a class="og-hover-list__link" href="#">
        <span class="og-hover-list__main"><span class="og-hover-list__title">Acme Cloud</span><span class="og-hover-list__tags"><span>TypeScript</span><span>Edge</span><span>API</span></span></span>
        <span class="og-hover-list__cta">View case study <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg></span>
      </a>
      <figure class="og-hover-list__preview" aria-hidden="true"><img src="/images/studio-workspace.jpg" alt="" width="640" height="400" /></figure>
    </li>
    <li class="og-hover-list__item">
      <a class="og-hover-list__link" href="#">
        <span class="og-hover-list__main"><span class="og-hover-list__title">Northwind Pay</span><span class="og-hover-list__tags"><span>React</span><span>Billing</span><span>Webhooks</span></span></span>
        <span class="og-hover-list__cta">View case study <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg></span>
      </a>
      <figure class="og-hover-list__preview" aria-hidden="true"><img src="/images/architecture-minimal.jpg" alt="" width="640" height="400" /></figure>
    </li>
    <li class="og-hover-list__item">
      <a class="og-hover-list__link" href="#">
        <span class="og-hover-list__main"><span class="og-hover-list__title">Helios Studio</span><span class="og-hover-list__tags"><span>Design Tokens</span><span>CSS</span></span></span>
        <span class="og-hover-list__cta">View case study <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg></span>
      </a>
      <figure class="og-hover-list__preview" aria-hidden="true"><img src="/images/abstract-glass.jpg" alt="" width="640" height="400" /></figure>
    </li>
  </ul>
</div>`,
        react: `import { OgHoverList } from '@og-ui/react';

export function CaseStudyList() {
  return (
    <OgHoverList
      items={[
        {
          title: 'Acme Cloud',
          href: '/work/acme-cloud',
          tags: ['TypeScript', 'Edge', 'API'],
          cta: 'View case study',
          preview: <img src="/images/studio-workspace.jpg" alt="" width={640} height={400} />,
        },
        {
          title: 'Northwind Pay',
          href: '/work/northwind-pay',
          tags: ['React', 'Billing', 'Webhooks'],
          cta: 'View case study',
          preview: <img src="/images/architecture-minimal.jpg" alt="" width={640} height={400} />,
        },
        {
          title: 'Helios Studio',
          href: '/work/helios-studio',
          tags: ['Design Tokens', 'CSS'],
          cta: 'View case study',
          preview: <img src="/images/abstract-glass.jpg" alt="" width={640} height={400} />,
        },
      ]}
    />
  );
}`,
      },
    ],
    react: `import { OgHoverList } from '@og-ui/react';

<OgHoverList
  items={[
    {
      title: 'Acme Cloud',
      href: '/work/acme-cloud',
      tags: ['TypeScript', 'Edge', 'API'],
      preview: <img src="/images/studio-workspace.jpg" alt="" width={640} height={400} />,
    },
  ]}
/>`,
    keyboard: [
      'Each row is one link, so Tab walks the rows and Enter opens one. The preview is decoration (aria-hidden, empty alt): the row text already names the project.',
      'With a mouse the preview follows the pointer. With the keyboard it appears beside the focused row. Under reduced motion it follows without smoothing; on touch screens it becomes a thumbnail.',
    ],
    notes: ['Give each preview its real width and height so the page does not jump. Keep the text in the link self-explanatory.'],
  },
  {
    slug: 'link-preview',
    title: 'Link preview',
    group: 'Site & pages',
    summary: 'A text link that shows a preview picture above it on hover and keyboard focus. The card leans towards the pointer and stays on screen.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Inline links',
        html: `<p style="max-width: 32rem; line-height: 2.2; margin-top: 3.5rem">
  Read the
  <a class="og-link og-link-preview" href="#">Design Tokens Guide<span class="og-link-preview__card" aria-hidden="true"><img src="/images/studio-workspace.jpg" alt="" width="640" height="400" /></span></a>
  or inspect the
  <a class="og-link og-link-preview" href="#">Component Specification<span class="og-link-preview__card" aria-hidden="true"><img src="/images/architecture-minimal.jpg" alt="" width="640" height="400" /></span></a>.
</p>`,
        react: `import { OgLinkPreview } from '@og-ui/react';

export function DocsLinks() {
  return (
    <p>
      Read the{' '}
      <OgLinkPreview href="/docs/theming" preview={<img src="/images/studio-workspace.jpg" alt="" width={640} height={400} />}>
        Design Tokens Guide
      </OgLinkPreview>{' '}
      or inspect the{' '}
      <OgLinkPreview href="/docs/theming/contract" preview={<img src="/images/architecture-minimal.jpg" alt="" width={640} height={400} />}>
        Component Specification
      </OgLinkPreview>.
    </p>
  );
}`,
      },
    ],
    react: `import { OgLinkPreview } from '@og-ui/react';

<p>
  Read the{' '}
  <OgLinkPreview href="/docs/theming" preview={<img src="/images/studio-workspace.jpg" alt="" width={640} height={400} />}>
    Design Tokens Guide
  </OgLinkPreview>.
</p>`,
    keyboard: [
      'It is a normal link: Tab focuses it and Enter follows it. Focus shows the preview too, so keyboard users get the same picture.',
      'The picture is decoration (aria-hidden, empty alt), so the link text must make sense alone. Touch screens have no hover, so they get the plain link.',
      'The card leans half as far as the pointer from the link middle, stays 8px inside the screen, and opens below the link when there is no room above.',
    ],
    notes: ['OG UI makes no network calls. To preview a live page, save a screenshot of it at build time and point the image at that file.'],
  },
];

export const groups = ['Actions & display', 'Forms', 'Overlays', 'Feedback', 'Navigation & data', 'AI & chat', 'Motion & layout', 'Site & pages'] as const;
export const bySlug = (slug: string) => components.find((c) => c.slug === slug);

/** Replace {id} so every rendered copy of a snippet has its own ids. */
export const withIds = (html: string, id: string) => html.replaceAll('{id}', id);
