// One entry per component. The docs pages, the all-themes grid and /llms-full.txt all render
// from this file. `{id}` in HTML is replaced with a unique id per rendered copy.
// Keep this file pure TypeScript (no React/Next imports): packages/cli/scripts/build-registry.mjs imports it in Node.

export interface Variant {
  label: string;
  html: string;
}

export interface ComponentDoc {
  slug: string;
  title: string;
  group: 'Actions & display' | 'Forms' | 'Overlays' | 'Feedback' | 'Navigation & data' | 'Motion & layout' | 'Site & pages';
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

export const components: ComponentDoc[] = [
  // Actions & display -------------------------------------------------------
  {
    slug: 'button',
    title: 'Button',
    group: 'Actions & display',
    summary: 'Actions. Default, primary, ghost and danger, in three sizes, plus a square icon button.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Variants',
        html: `<button class="og-button og-button--primary">Save changes</button>
<button class="og-button">Cancel</button>
<button class="og-button og-button--ghost">Skip</button>
<button class="og-button og-button--danger">Delete</button>`,
      },
      {
        label: 'Sizes',
        html: `<button class="og-button og-button--primary og-button--sm">Small</button>
<button class="og-button og-button--primary">Medium</button>
<button class="og-button og-button--primary og-button--lg">Large</button>`,
      },
      {
        label: 'Icon and disabled',
        html: `<button class="og-button og-button--icon" aria-label="Copy link">⧉</button>
<button class="og-button" disabled>Disabled</button>`,
      },
      {
        label: 'Shine (hover it)',
        html: `<button class="og-button og-button--primary og-button--lg og-button--shine">Start free trial</button>`,
      },
    ],
    react: `import { Button } from '@og-ui/react';

<Button variant="primary">Save changes</Button>
<Button variant="ghost" size="sm">Skip</Button>
<Button icon aria-label="Copy link">⧉</Button>
<Button variant="primary" shine>Start free trial</Button>`,
    keyboard: ['Tab focuses it; Enter and Space activate it (native <button>).', 'An icon button needs an aria-label.'],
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
      },
      {
        label: 'Palette',
        html: `<span class="og-badge og-badge--1">Design</span>
<span class="og-badge og-badge--2">Marketing</span>
<span class="og-badge og-badge--3">Finance</span>
<span class="og-badge og-badge--4">Ops</span>
<span class="og-badge og-badge--5">Research</span>
<span class="og-badge og-badge--6">Support</span>`,
      },
    ],
    react: `import { Badge } from '@og-ui/react';

<Badge variant="success">Paid</Badge>
<Badge variant={3}>Finance</Badge>
<Badge variant="accent" solid>Pro</Badge>`,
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
        html: `<span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Asha Rao" /></span>
<span class="og-avatar"><img src="/images/avatar-2.jpg" alt="Omkar Lande" /></span>
<span class="og-avatar og-avatar--lg"><img src="/images/avatar-3.jpg" alt="Lena Park" /></span>`,
      },
      {
        label: 'Initials fallback',
        html: `<span class="og-avatar og-avatar--sm og-avatar--1" role="img" aria-label="Asha Rao">AR</span>
<span class="og-avatar og-avatar--2" role="img" aria-label="Omkar Lande">OL</span>
<span class="og-avatar og-avatar--lg og-avatar--3" role="img" aria-label="Dev Mehta">DM</span>`,
      },
      {
        label: 'Stacked group',
        html: `<div class="og-avatar-group">
  <span class="og-avatar"><img src="/images/avatar-1.jpg" alt="Asha Rao" /></span>
  <span class="og-avatar"><img src="/images/avatar-2.jpg" alt="Omkar Lande" /></span>
  <span class="og-avatar"><img src="/images/avatar-3.jpg" alt="Lena Park" /></span>
  <span class="og-avatar"><img src="/images/avatar-4.jpg" alt="Sam Ito" /></span>
  <span class="og-avatar og-avatar--5" role="img" aria-label="8 more teammates">+8</span>
</div>`,
      },
    ],
    react: `import { Avatar } from '@og-ui/react';

<Avatar name="Omkar Lande" src="/images/avatar-2.jpg" />
<Avatar name="Asha Rao" src="/images/avatar-1.jpg" size="lg" />
<Avatar name="Dev Mehta" color={3} />`,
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
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Asha Rao" /></span>
      <span style="font-size: 0.8125rem; font-weight: var(--og-font-weight-strong)">Asha Rao</span>
    </span>
    <button class="og-button og-button--primary og-button--sm">Read story</button>
  </footer>
</article>`,
      },
      {
        label: 'Invoice card',
        html: `<article class="og-card" style="max-width: 22rem">
  <header class="og-card__header">
    <h3 class="og-card__title">Invoice #1042</h3>
    <p class="og-card__description">Acme Ltd · due in 12 days</p>
  </header>
  <div class="og-card__body">₹4,200 for design systems work in November.</div>
  <footer class="og-card__footer" style="justify-content: space-between">
    <span class="og-badge og-badge--warning">Pending</span>
    <button class="og-button og-button--primary og-button--sm">Send invoice</button>
  </footer>
</article>`,
      },
      {
        label: 'Tints',
        html: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 1rem; width: 100%">
  <article class="og-card og-card--tint-1"><h3 class="og-card__title">Roadmap</h3><p class="og-card__description">12 open items</p></article>
  <article class="og-card og-card--tint-3"><h3 class="og-card__title">Revenue</h3><p class="og-card__description">Up 18% this month</p></article>
  <article class="og-card og-card--tint-5"><h3 class="og-card__title">Uptime</h3><p class="og-card__description">99.98% across EU</p></article>
</div>`,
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
    <button class="og-button og-button--primary og-button--sm">Explore</button>
  </footer>
</article>`,
    react: `import { Card, Button, Badge } from '@og-ui/react';

<Card
  title="Designing multi-surface tokens"
  description="One semantic contract, seven visual languages."
  footer={<Button variant="primary" size="sm">Read story</Button>}
>
  <img className="og-card__media" src="/images/hero-mountain.jpg" alt="Alpine ridge" />
</Card>`,
    keyboard: ['Not focusable itself; Tab moves through the controls inside.'],
  },
  {
    slug: 'surface',
    title: 'Surface',
    group: 'Actions & display',
    summary: 'The three materials every theme defines: raised, inset and overlay. Build your own components on them.',
    tileLayout: 'grid',
    variants: [
      {
        label: 'Materials',
        html: `<div class="og-surface" style="padding: 1rem 1.25rem">Raised</div>
<div class="og-surface og-surface--inset" style="padding: 1rem 1.25rem">Inset</div>
<div class="og-surface og-surface--overlay" style="padding: 1rem 1.25rem">Overlay</div>`,
      },
    ],
    react: `// No wrapper needed: use the classes.
<div className="og-surface og-surface--inset">…</div>`,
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
      },
    ],
    react: `import { Kbd } from '@og-ui/react';

<Kbd>Ctrl</Kbd> <Kbd>K</Kbd>`,
    keyboard: ['A native <kbd>: screen readers read the key name. Write keys as they are printed on the keyboard (Ctrl, Shift, Esc).'],
  },

  // Forms --------------------------------------------------------------------
  {
    slug: 'input',
    title: 'Input',
    group: 'Forms',
    summary: 'Text fields and textareas with a visible label, hint and invalid state.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Field',
        html: `<label class="og-field" style="width: 100%; max-width: 22rem">
  <span class="og-label">Work email</span>
  <input class="og-input" type="email" placeholder="omkar@ogom.in" />
  <span class="og-hint">We never share your email with third parties.</span>
</label>`,
      },
      {
        label: 'Invalid and multiline',
        html: `<div style="display: grid; gap: 1rem; width: 100%; max-width: 22rem">
  <label class="og-field">
    <span class="og-label">Company</span>
    <input class="og-input" aria-invalid="true" aria-describedby="{id}-err" value="?" />
    <span class="og-hint" id="{id}-err">Enter your company name.</span>
  </label>
  <label class="og-field">
    <span class="og-label">Project brief</span>
    <textarea class="og-input og-input--multiline" placeholder="Describe your design system goals…"></textarea>
  </label>
</div>`,
      },
    ],
    react: `import { Input } from '@og-ui/react';

<Input label="Work email" type="email" hint="We never share it." />
<Input label="Company" invalid aria-describedby="company-err" />`,
    keyboard: ['Native input: Tab to focus, typing as usual.'],
    notes: ['Link the error text with aria-describedby so screen readers read it with the field.'],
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
  <span class="og-label">Plan</span>
  <span class="og-select"><select><option>Free</option><option selected>Pro</option><option>Team</option></select></span>
</label>`,
      },
    ],
    react: `import { Select } from '@og-ui/react';

<Select label="Plan" defaultValue="pro">
  <option value="free">Free</option>
  <option value="pro">Pro</option>
</Select>`,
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
  <label class="og-check"><input type="checkbox" class="og-checkbox" /> Weekly summary</label>
  <label class="og-check"><input type="checkbox" class="og-checkbox" disabled /> Disabled</label>
</div>`,
      },
      {
        label: 'Radio group',
        html: `<fieldset class="og-radio-group og-radio-group--row">
  <legend class="og-label">Billing</legend>
  <label class="og-check"><input type="radio" name="{id}" class="og-radio" checked /> Monthly</label>
  <label class="og-check"><input type="radio" name="{id}" class="og-radio" /> Yearly</label>
</fieldset>`,
      },
    ],
    react: `import { Checkbox } from '@og-ui/react';

<Checkbox label="Email me receipts" defaultChecked />
<Checkbox label="Select all" indeterminate />`,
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
  <label class="og-check"><input type="checkbox" role="switch" class="og-switch" checked /> Notifications</label>
  <label class="og-check"><input type="checkbox" role="switch" class="og-switch" /> Dark sidebar</label>
</div>`,
      },
    ],
    react: `import { Switch } from '@og-ui/react';

<Switch label="Notifications" defaultChecked />`,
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
    <span class="og-label">Volume</span>
    <input type="range" class="og-slider" min="0" max="100" value="62" />
  </label>
  <label class="og-field">
    <span class="og-label">Surface blur intensity</span>
    <input type="range" class="og-slider" min="0" max="100" value="35" />
  </label>
</div>`,
      },
    ],
    react: `import { Slider } from '@og-ui/react';

<Slider label="Volume" defaultValue={62} />`,
    keyboard: ['Arrow keys step by 1; Page Up/Down by 10%; Home and End jump to the ends.'],
    notes: ['Add aria-valuetext when the number needs a unit (“62 percent”).', 'og-ui.js keeps the fill in sync while dragging.'],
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
        html: `<button class="og-button og-button--danger" data-og-open="{id}">Delete project</button>
<dialog class="og-dialog" id="{id}" aria-labelledby="{id}-t">
  <header class="og-dialog__header">
    <div>
      <h2 class="og-dialog__title" id="{id}-t">Delete project?</h2>
      <p class="og-dialog__description">This removes all 24 files. You can’t undo it.</p>
    </div>
    <button class="og-dialog__close" data-og-close aria-label="Close"></button>
  </header>
  <footer class="og-dialog__footer">
    <button class="og-button og-button--ghost" data-og-close>Cancel</button>
    <button class="og-button og-button--danger" data-og-close="delete">Delete</button>
  </footer>
</dialog>`,
      },
      {
        label: 'Profile dialog',
        html: `<button class="og-button og-button--primary" data-og-open="{id}-profile">Edit profile</button>
<dialog class="og-dialog" id="{id}-profile" aria-labelledby="{id}-pt">
  <header class="og-dialog__header">
    <div style="display: flex; align-items: center; gap: 0.75rem">
      <span class="og-avatar"><img src="/images/avatar-2.jpg" alt="Omkar Lande" /></span>
      <div>
        <h2 class="og-dialog__title" id="{id}-pt">Edit profile</h2>
        <p class="og-dialog__description">Update your public name and workspace role.</p>
      </div>
    </div>
    <button class="og-dialog__close" data-og-close aria-label="Close"></button>
  </header>
  <div class="og-dialog__body" style="display: grid; gap: 0.875rem">
    <label class="og-field"><span class="og-label">Display name</span><input class="og-input" value="Omkar Lande" /></label>
    <label class="og-field"><span class="og-label">Role</span><input class="og-input" value="Design Engineer" /></label>
  </div>
  <footer class="og-dialog__footer">
    <button class="og-button og-button--ghost" data-og-close>Cancel</button>
    <button class="og-button og-button--primary" data-og-close="save">Save profile</button>
  </footer>
</dialog>`,
      },
      {
        label: 'Drawer',
        html: `<button class="og-button" data-og-open="{id}">Filters</button>
<dialog class="og-dialog og-drawer" id="{id}" aria-labelledby="{id}-t">
  <header class="og-dialog__header">
    <h2 class="og-dialog__title" id="{id}-t">Filters</h2>
    <button class="og-dialog__close" data-og-close aria-label="Close"></button>
  </header>
  <div class="og-dialog__body" style="display: grid; gap: 0.75rem">
    <label class="og-check"><input type="checkbox" class="og-checkbox" checked /> Paid</label>
    <label class="og-check"><input type="checkbox" class="og-checkbox" /> Overdue</label>
    <label class="og-check"><input type="checkbox" class="og-checkbox" /> Draft</label>
  </div>
</dialog>`,
      },
    ],
    react: `import { Dialog, Button } from '@og-ui/react';

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Delete project</Button>
<Dialog
  open={open}
  onOpenChange={setOpen}
  title="Delete project?"
  description="This removes all 24 files."
  footer={<Button variant="danger" data-og-close="delete">Delete</Button>}
/>
// Drawer: <Dialog drawer="left" …>`,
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
        html: `<button class="og-button" popovertarget="{id}">Share</button>
<div popover id="{id}" class="og-popover">
  <div style="display: grid; gap: 0.75rem">
    <div style="display: flex; align-items: center; gap: 0.625rem">
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="Lena Park" /></span>
      <div>
        <strong style="display: block; font-size: 0.875rem">Share this project</strong>
        <span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Anyone with the link can view</span>
      </div>
    </div>
    <input class="og-input" readonly value="https://ui.ogom.in/r/bento" aria-label="Share link" />
    <button class="og-button og-button--primary og-button--sm og-button--block">Copy invite link</button>
  </div>
</div>`,
      },
      {
        label: 'Menu',
        html: `<button class="og-button" popovertarget="{id}" aria-haspopup="menu">Actions ▾</button>
<div popover id="{id}" class="og-popover og-menu" role="menu" aria-label="Project actions">
  <button class="og-menu__item" role="menuitem"><span style="flex: 1">Rename</span><kbd class="og-kbd">R</kbd></button>
  <button class="og-menu__item" role="menuitem"><span style="flex: 1">Duplicate</span><kbd class="og-kbd">⌘D</kbd></button>
  <hr class="og-menu__separator" />
  <button class="og-menu__item og-menu__item--danger" role="menuitem"><span style="flex: 1">Delete</span><kbd class="og-kbd">⌫</kbd></button>
</div>`,
      },
    ],
    react: `import { Popover, Menu, MenuItem, MenuSeparator, Button } from '@og-ui/react';

<Popover trigger={<Button>Share</Button>}>Anyone with the link can view it.</Popover>

<Menu trigger={<Button>Actions ▾</Button>} label="Project actions">
  <MenuItem onClick={rename}>Rename</MenuItem>
  <MenuSeparator />
  <MenuItem danger onClick={remove}>Delete</MenuItem>
</Menu>`,
    keyboard: [
      'Enter or Space on the trigger opens it; a menu focuses its first item.',
      'Menu: Down/Up move (and wrap), Home/End jump to the first/last item.',
      'Esc closes and returns focus to the trigger; choosing an item does too.',
      'Tab closes a menu and moves on.',
    ],
    install: 'popover (menu: ogui add menu)',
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
        html: `<span class="og-tooltip" data-tip="Copy link"><button class="og-button og-button--icon" aria-label="Copy link">⧉</button></span>
<span class="og-tooltip" data-tip="Settings" data-tip-side="bottom"><button class="og-button og-button--icon" aria-label="Settings">⚙</button></span>`,
      },
    ],
    react: `// No wrapper needed:
<span className="og-tooltip" data-tip="Copy link">
  <Button icon aria-label="Copy link">⧉</Button>
</span>`,
    keyboard: ['Shows on focus. Esc hides it without moving focus (WCAG 1.4.13); it returns after focus leaves.'],
    notes: ['The tooltip is decorative: put the same text in the control’s aria-label.'],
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
        html: `<button class="og-button og-button--primary" onclick="window.ogToast?.('Invoice sent', { variant: 'success', description: 'Acme Ltd will get it in a minute.' })">Success toast</button>
<button class="og-button" onclick="window.ogToast?.('Card expires soon', { variant: 'warning', description: 'Update your billing card before Friday.' })">Warning toast</button>
<button class="og-button" onclick="window.ogToast?.('Theme switched', { variant: 'accent', description: 'All tokens updated in 1 attribute.' })">Accent toast</button>
<button class="og-button og-button--danger" onclick="window.ogToast?.('Payment failed', { variant: 'danger', description: 'The card was declined.' })">Error toast</button>`,
      },
      {
        label: 'Inline preview',
        html: `<ol class="d-toast-preview">
  <li class="og-toast og-toast--success">
    <div class="og-toast__title">Invoice sent</div>
    <div class="og-toast__description">Acme Ltd will receive it in a minute.</div>
    <button class="og-toast__close" type="button" aria-label="Dismiss"></button>
  </li>
  <li class="og-toast og-toast--accent">
    <div class="og-toast__title">Deployment ready</div>
    <div class="og-toast__description">ui.ogom.in published with 7 themes.</div>
    <button class="og-toast__close" type="button" aria-label="Dismiss"></button>
  </li>
</ol>`,
      },
    ],
    tileHtml: `<ol class="d-toast-preview">
  <li class="og-toast og-toast--success">
    <div class="og-toast__title">Invoice sent</div>
    <div class="og-toast__description">Acme Ltd will get it in a minute.</div>
    <button class="og-toast__close" type="button" aria-label="Dismiss"></button>
  </li>
</ol>`,
    react: `import { useToast } from '@og-ui/react';

const toast = useToast();
toast('Invoice sent', { variant: 'success', description: 'Acme Ltd will get it in a minute.' });`,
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
  <div class="og-alert og-alert--accent" role="status"><p class="og-alert__title">Design tokens synced</p><p class="og-alert__description">7 themes and 392 WCAG AA contrast pairs verified.</p></div>
  <div class="og-alert og-alert--success" role="status"><p class="og-alert__title">Payment received</p><p class="og-alert__description">₹4,200 from Acme Ltd landed in your account.</p></div>
  <div class="og-alert og-alert--warning" role="status"><p class="og-alert__title">Card expires soon</p><p class="og-alert__description">Update it before 1 January.</p></div>
  <div class="og-alert og-alert--danger" role="alert"><p class="og-alert__title">Sync failed</p><p class="og-alert__description">We’ll retry in 5 minutes.</p></div>
</div>`,
      },
    ],
    tileHtml: `<div style="display: grid; gap: 0.625rem; width: 100%">
  <div class="og-alert og-alert--success" role="status"><p class="og-alert__title">Payment received</p><p class="og-alert__description">₹4,200 from Acme Ltd landed.</p></div>
  <div class="og-alert og-alert--warning" role="status"><p class="og-alert__title">Card expires soon</p><p class="og-alert__description">Update it before 1 January.</p></div>
</div>`,
    react: `import { Alert } from '@og-ui/react';

<Alert variant="warning" title="Card expires soon">Update it before 1 January.</Alert>`,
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
      },
    ],
    react: `import { Progress } from '@og-ui/react';

<Progress value={64} aria-label="Upload" />`,
    keyboard: ['Not focusable. Give it an aria-label.'],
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
      },
    ],
    react: `import { Skeleton } from '@og-ui/react';

<Skeleton shape="circle" style={{ width: 40, height: 40 }} />
<Skeleton shape="text" style={{ width: '70%' }} />`,
    keyboard: ['Hidden from screen readers; set aria-busy on the region that is loading.'],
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
    <button class="og-tabs__tab" role="tab" aria-selected="true" aria-controls="{id}-1" id="{id}-1t">Profile</button>
    <button class="og-tabs__tab" role="tab" aria-selected="false" aria-controls="{id}-2" id="{id}-2t" tabindex="-1">Billing</button>
    <button class="og-tabs__tab" role="tab" aria-selected="false" aria-controls="{id}-3" id="{id}-3t" tabindex="-1">Team</button>
  </div>
  <div class="og-tabs__panel og-card" role="tabpanel" id="{id}-1" aria-labelledby="{id}-1t" tabindex="0">
    <div style="display: flex; align-items: center; gap: 0.75rem">
      <span class="og-avatar"><img src="/images/avatar-2.jpg" alt="Omkar Lande" /></span>
      <div>
        <strong style="display: block">Omkar Lande</strong>
        <span style="color: var(--og-color-text-muted); font-size: 0.8125rem">Creator of OG UI · IST (UTC+5:30)</span>
      </div>
    </div>
  </div>
  <div class="og-tabs__panel og-card" role="tabpanel" id="{id}-2" aria-labelledby="{id}-2t" tabindex="0" hidden>Plan: Team (10 seats) · Next invoice ₹2,400 on 1 Jan.</div>
  <div class="og-tabs__panel og-card" role="tabpanel" id="{id}-3" aria-labelledby="{id}-3t" tabindex="0" hidden>4 active collaborators across Design & Engineering.</div>
</div>`,
      },
    ],
    react: `import { Tabs } from '@og-ui/react';

<Tabs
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
  <details name="{id}"><summary>Does it need React?</summary><div class="og-accordion__content">No. It’s CSS classes plus a 3 KB script; React wrappers are optional.</div></details>
  <details name="{id}"><summary>Is it accessible?</summary><div class="og-accordion__content">Every theme is contrast-checked and every component keyboard-tested.</div></details>
</div>`,
      },
    ],
    react: `import { Accordion, AccordionItem } from '@og-ui/react';

<Accordion single>
  <AccordionItem title="What is OG UI?" open>One library, seven themes.</AccordionItem>
  <AccordionItem title="Does it need React?">No.</AccordionItem>
</Accordion>`,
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
          <th aria-sort="none"><button class="og-table__sort">Invoice</button></th>
          <th aria-sort="none"><button class="og-table__sort">Client</button></th>
          <th>Plan</th>
          <th aria-sort="none"><button class="og-table__sort">Status</button></th>
          <th class="og-table__num" aria-sort="none"><button class="og-table__sort">Amount</button></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>#1042</td>
          <td><span style="display: inline-flex; align-items: center; gap: 0.5rem"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Asha Rao" /></span>Acme Ltd</span></td>
          <td>Team</td>
          <td><span class="og-badge og-badge--warning">Pending</span></td>
          <td class="og-table__num">₹4,200</td>
        </tr>
        <tr>
          <td>#1041</td>
          <td><span style="display: inline-flex; align-items: center; gap: 0.5rem"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-2.jpg" alt="Omkar Lande" /></span>Northwind</span></td>
          <td>Enterprise</td>
          <td><span class="og-badge og-badge--success">Paid</span></td>
          <td class="og-table__num">₹12,800</td>
        </tr>
        <tr>
          <td>#1040</td>
          <td><span style="display: inline-flex; align-items: center; gap: 0.5rem"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="Lena Park" /></span>Globex</span></td>
          <td>Pro</td>
          <td><span class="og-badge og-badge--danger">Overdue</span></td>
          <td class="og-table__num">₹2,150</td>
        </tr>
        <tr>
          <td>#1039</td>
          <td><span style="display: inline-flex; align-items: center; gap: 0.5rem"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-4.jpg" alt="Sam Ito" /></span>Studio Nord</span></td>
          <td>Team</td>
          <td><span class="og-badge og-badge--accent">Draft</span></td>
          <td class="og-table__num">₹6,400</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>`,
      },
    ],
    react: `import { useMemo, useState } from 'react';
import { Input, Table } from '@og-ui/react';

// In React, keep sort and search in state and render the rows you want;
// og-ui.js's DOM sorting is for plain HTML pages.
const [query, setQuery] = useState('');
const [sort, setSort] = useState<{ key: 'client' | 'amount'; dir: 'ascending' | 'descending' }>();
const rows = useMemo(() => {
  const found = invoices.filter((r) => r.client.toLowerCase().includes(query.toLowerCase()));
  if (!sort) return found;
  const sign = sort.dir === 'ascending' ? 1 : -1;
  return [...found].sort((a, b) => (a[sort.key] > b[sort.key] ? sign : -sign));
}, [query, sort]);
const ariaSort = (key: 'client' | 'amount') => (sort?.key === key ? sort.dir : 'none');
const toggle = (key: 'client' | 'amount') =>
  setSort({ key, dir: sort?.key === key && sort.dir === 'ascending' ? 'descending' : 'ascending' });

<div className="og-table-toolbar">
  <Input type="search" placeholder="Search clients…" aria-label="Search clients" value={query} onChange={(e) => setQuery(e.target.value)} />
</div>
<Table>
  <thead>
    <tr>
      <th aria-sort={ariaSort('client')}><button className="og-table__sort" onClick={() => toggle('client')}>Client</button></th>
      <th className="og-table__num" aria-sort={ariaSort('amount')}><button className="og-table__sort" onClick={() => toggle('amount')}>Amount</button></th>
    </tr>
  </thead>
  <tbody>
    {rows.map((r) => (
      <tr key={r.id}><td>{r.client}</td><td className="og-table__num">{r.amount}</td></tr>
    ))}
  </tbody>
</Table>`,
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
  <a class="og-pagination__item" href="#" aria-label="Previous page" aria-disabled="true">‹</a>
  <a class="og-pagination__item" href="#" aria-current="page">1</a>
  <a class="og-pagination__item" href="#">2</a>
  <a class="og-pagination__item" href="#">3</a>
  <span class="og-pagination__gap" aria-hidden="true">…</span>
  <a class="og-pagination__item" href="#">12</a>
  <a class="og-pagination__item" href="#" aria-label="Next page">›</a>
</nav>`,
      },
    ],
    react: `import { Pagination } from '@og-ui/react';

<Pagination page={page} pageCount={12} onPageChange={setPage} />
// or links: getHref={(p) => \`?page=\${p}\`}`,
    keyboard: ['Tab moves through the links; Enter follows one. A disabled link stays focusable but does nothing.'],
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
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Asha Rao" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Asha Rao</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Design Lead</span></div>
          </div>
          <p class="og-card__description">“Switched our entire app to Claymorphism in one afternoon.”</p>
        </article>
      </li>
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-2.jpg" alt="Dev Mehta" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Dev Mehta</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Staff Engineer</span></div>
          </div>
          <p class="og-card__description">“Zero runtime CSS and native dialogs out of the box.”</p>
        </article>
      </li>
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="Lena Park" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Lena Park</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Product Designer</span></div>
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
            <div><strong style="display: block; font-size: 0.8125rem">Asha Rao</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Design Lead</span></div>
          </div>
          <p class="og-card__description">“Switched our entire app to Claymorphism in one afternoon.”</p>
        </article>
      </li>
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-2.jpg" alt="" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Dev Mehta</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Staff Engineer</span></div>
          </div>
          <p class="og-card__description">“Zero runtime CSS and native dialogs out of the box.”</p>
        </article>
      </li>
      <li>
        <article class="og-card" style="width: 16rem">
          <div style="display: flex; align-items: center; gap: 0.625rem">
            <span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="" /></span>
            <div><strong style="display: block; font-size: 0.8125rem">Lena Park</strong><span style="font-size: 0.75rem; color: var(--og-color-text-muted)">Product Designer</span></div>
          </div>
          <p class="og-card__description">“Liquid glass and Aurora look effortlessly crisp.”</p>
        </article>
      </li>
    </ul>
  </div>
  <div><button class="og-button og-button--sm" data-og-pause="{id}-row" aria-pressed="false">Pause</button></div>
</div>`,
      },
      {
        label: 'Logos row',
        html: `<div class="og-marquee" style="--og-marquee-duration: 22s; width: 100%">
  <ul class="og-marquee__track">
    <li><span class="og-badge og-badge--1">Acme Ltd</span></li>
    <li><span class="og-badge og-badge--2">Northwind</span></li>
    <li><span class="og-badge og-badge--3">Globex</span></li>
    <li><span class="og-badge og-badge--4">Initech</span></li>
    <li><span class="og-badge og-badge--5">Umbrella</span></li>
    <li><span class="og-badge og-badge--6">Hooli</span></li>
  </ul>
  <ul class="og-marquee__track" aria-hidden="true">
    <li><span class="og-badge og-badge--1">Acme Ltd</span></li>
    <li><span class="og-badge og-badge--2">Northwind</span></li>
    <li><span class="og-badge og-badge--3">Globex</span></li>
    <li><span class="og-badge og-badge--4">Initech</span></li>
    <li><span class="og-badge og-badge--5">Umbrella</span></li>
    <li><span class="og-badge og-badge--6">Hooli</span></li>
  </ul>
</div>`,
      },
    ],
    tileHtml: `<div class="og-marquee" style="--og-marquee-duration: 20s; width: 100%">
  <ul class="og-marquee__track">
    <li><span class="og-badge og-badge--1">Acme Ltd</span></li>
    <li><span class="og-badge og-badge--2">Northwind</span></li>
    <li><span class="og-badge og-badge--3">Globex</span></li>
    <li><span class="og-badge og-badge--4">Initech</span></li>
  </ul>
  <ul class="og-marquee__track" aria-hidden="true">
    <li><span class="og-badge og-badge--1">Acme Ltd</span></li>
    <li><span class="og-badge og-badge--2">Northwind</span></li>
    <li><span class="og-badge og-badge--3">Globex</span></li>
    <li><span class="og-badge og-badge--4">Initech</span></li>
  </ul>
</div>`,
    react: `import { Marquee, Badge, Button } from '@og-ui/react';

const [paused, setPaused] = useState(false);
<Marquee duration={24} paused={paused} items={clients.map((c) => <Badge key={c}>{c}</Badge>)} />
<Button size="sm" aria-pressed={paused} onClick={() => setPaused(!paused)}>Pause</Button>`,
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
    <span class="og-ticker" data-og-ticker style="font-size: 1.75rem; font-weight: 700">₹12,800</span>
    <span class="og-badge og-badge--success">+14.2%</span>
  </article>
  <article class="og-card">
    <span class="og-label">Uptime SLA</span>
    <span class="og-ticker" data-og-ticker style="font-size: 1.75rem; font-weight: 700">99.9%</span>
    <span class="og-badge og-badge--accent">Global</span>
  </article>
  <article class="og-card">
    <span class="og-label">WCAG AA pairs</span>
    <span class="og-ticker" data-og-ticker style="font-size: 1.75rem; font-weight: 700">392 pairs</span>
    <span class="og-badge og-badge--3">Verified</span>
  </article>
</div>`,
      },
    ],
    react: `import { Ticker } from '@og-ui/react';

<Ticker>₹12,800</Ticker>
<Ticker from={90}>99.9%</Ticker>`,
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
      <h3 class="og-card__title">3 KB of progressive script</h3>
      <p class="og-card__description">Menus, tabs, sliders and toasts work natively; CSS handles the rest.</p>
    </header>
  </article>
</div>`,
      },
    ],
    tileHtml: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 0.75rem; width: 100%">
  <article class="og-card og-spotlight">
    <h3 class="og-card__title">Seven themes</h3>
    <p class="og-card__description">One attribute switches every component.</p>
  </article>
  <article class="og-card og-spotlight">
    <h3 class="og-card__title">3 KB script</h3>
    <p class="og-card__description">Menus, tabs, sliders and toasts.</p>
  </article>
</div>`,
    react: `import { Card } from '@og-ui/react';

<Card spotlight title="Seven themes" description="One attribute switches every component." />`,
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
    <p class="og-card__description">₹2,400 / month · 10 seats &amp; custom themes</p>
  </header>
  <footer class="og-card__footer"><button class="og-button og-button--primary og-button--block og-button--shine">Choose Team Pro</button></footer>
</article>`,
      },
    ],
    tileHtml: `<article class="og-card og-beam" style="width: 100%">
  <header class="og-card__header">
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem">
      <h3 class="og-card__title">Team Pro</h3>
      <span class="og-badge og-badge--accent og-badge--solid">Popular</span>
    </div>
    <p class="og-card__description">₹2,400 a month for 10 seats</p>
  </header>
  <footer class="og-card__footer"><button class="og-button og-button--primary og-button--block">Choose Team</button></footer>
</article>`,
    react: `import { Card } from '@og-ui/react';

<Card beam title="Team" description="₹2,400 a month for 10 seats" />`,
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
      <button class="og-button og-button--primary og-button--sm">Explore themes</button>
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
      <p class="og-card__description"><strong style="font-size: 1.375rem; color: var(--og-color-text)"><span class="og-ticker" data-og-ticker>392</span></strong> pairs verified.</p>
    </header>
    <progress class="og-progress" value="100" max="100" aria-label="WCAG AA contrast coverage"></progress>
  </article>
  <article class="og-card og-bento__item">
    <header class="og-card__header">
      <h3 class="og-card__title">Built for teams</h3>
      <p class="og-card__description">Any --og-accent re-tints every theme.</p>
    </header>
    <div class="og-avatar-group" style="margin-top: auto">
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Asha Rao" /></span>
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-2.jpg" alt="Omkar Lande" /></span>
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="Lena Park" /></span>
      <span class="og-avatar og-avatar--sm"><img src="/images/avatar-4.jpg" alt="Sam Ito" /></span>
    </div>
  </article>
</div>`,
      },
    ],
    react: `import { Bento, BentoItem, Badge, Button } from '@og-ui/react';

<Bento>
  <BentoItem size="large" spotlight title="Seven themes, one markup">
    <img className="og-card__media" src="/images/abstract-glass.jpg" alt="Glass spheres" />
    Clean, glass, liquid glass, neumorphism, clay, brutal and aurora.
  </BentoItem>
  <BentoItem size="wide" title="Light and dark" />
  <BentoItem title="AA contrast" />
  <BentoItem title="Any accent" />
</Bento>`,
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
  <a class="og-navbar__brand" href="#">OG UI</a>
  <nav class="og-navbar__links" aria-label="Primary">
    <a class="og-navbar__link" href="#" aria-current="page">Components</a>
    <a class="og-navbar__link" href="#">Themes</a>
    <a class="og-navbar__link" href="#">Install</a>
  </nav>
  <div class="og-navbar__actions"><button class="og-button og-button--primary og-button--sm">Get started</button></div>
  <button class="og-button og-button--icon og-navbar__toggle" data-og-open="{id}-menu" aria-label="Open menu">☰</button>
</header>
<dialog class="og-drawer" id="{id}-menu" aria-labelledby="{id}-menu-t">
  <div class="og-dialog__header"><h2 class="og-dialog__title" id="{id}-menu-t">Menu</h2><button class="og-dialog__close" data-og-close aria-label="Close menu">×</button></div>
  <div class="og-dialog__body" style="display: grid; gap: 0.5rem">
    <a class="og-navbar__link" href="#" aria-current="page">Components</a>
    <a class="og-navbar__link" href="#">Themes</a>
    <a class="og-navbar__link" href="#">Install</a>
  </div>
</dialog>`,
      },
    ],
    react: `import { Navbar } from '@og-ui/react';

<Navbar
  sticky
  brand="OG UI"
  links={[{ href: '/components', label: 'Components', current: true }, { href: '/themes', label: 'Themes' }]}
  actions={<Button variant="primary" size="sm">Get started</Button>}
  menuId="site-menu" // the id of an og-drawer holding the same links
  linkComponent={NextLink}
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
  <div class="og-footer__brand"><strong>OG UI</strong><p>One component library, seven design themes.</p></div>
  <nav class="og-footer__group" aria-label="Docs">
    <h2 class="og-footer__heading">Docs</h2>
    <a class="og-footer__link" href="#">Components</a>
    <a class="og-footer__link" href="#">Theming</a>
  </nav>
  <nav class="og-footer__group" aria-label="Elsewhere">
    <h2 class="og-footer__heading">Elsewhere</h2>
    <a class="og-footer__link" href="#">GitHub</a>
    <a class="og-footer__link" href="#">npm</a>
  </nav>
  <p class="og-footer__legal">© 2026 Omkar Lande. MIT licensed.</p>
</footer>`,
      },
    ],
    react: `import { Footer } from '@og-ui/react';

<Footer
  brand="OG UI"
  tagline="One component library, seven design themes."
  groups={[{ heading: 'Docs', links: [{ href: '/components', label: 'Components' }] }]}
  legal="© 2026 Omkar Lande. MIT licensed."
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
    <p class="og-section__eyebrow">Portfolio</p>
    <h2 class="og-section__title" id="{id}-t">Selected works</h2>
    <p class="og-section__lead">Products built end to end, each with an MCP server so AI assistants can use it directly.</p>
  </header>
</section>`,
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
      },
    ],
    react: `import { Section } from '@og-ui/react';

<Section hero center glow headingLevel={1} eyebrow="Components" title="Build once, wear any theme" lead="One attribute restyles every component.">
  {/* page content */}
</Section>`,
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
      },
    ],
    react: `import { Prose, TextLink } from '@og-ui/react';

<Prose>
  <h2>Heading</h2>
  <p>Text with a <TextLink href="/docs">link</TextLink>.</p>
</Prose>`,
    keyboard: ['Links keep their underline so they are not told apart by colour alone; focus uses the shared focus ring.'],
  },
  {
    slug: 'timeline',
    title: 'Timeline',
    group: 'Site & pages',
    summary: 'A vertical list of dated steps for experience, changelogs and roadmaps: logo, role, chip and bullets. Add data-og-timeline-progress and the accent line fills as the page scrolls.',
    tileLayout: 'wide',
    variants: [
      {
        label: 'Timeline',
        html: `<ol class="og-timeline" data-og-timeline-progress>
  <li class="og-timeline__item" aria-current="step">
    <span class="og-timeline__marker" aria-hidden="true"></span>
    <time class="og-timeline__time" datetime="2025-08">Aug 2025 to now</time>
    <div class="og-timeline__content">
      <div class="og-timeline__head">
        <span class="og-timeline__logo"><svg viewBox="0 0 40 40" role="img" aria-label="DeltaX logo"><circle cx="20" cy="20" r="18" fill="currentColor"/><path d="M12 14h16l-8 14z" fill="var(--og-color-bg)"/></svg></span>
        <div>
          <h3 class="og-timeline__title">Associate Product Developer</h3>
          <p class="og-timeline__sub">DeltaX <span class="og-badge og-badge--accent">1 yr 5 mo</span></p>
        </div>
      </div>
      <ul class="og-timeline__list">
        <li>Builds full-stack applications on C#, .NET and modern JavaScript.</li>
        <li>Adds Elasticsearch for fast search across large datasets.</li>
        <li>Designs data models and tunes queries with Prisma and SQL Server.</li>
      </ul>
    </div>
  </li>
  <li class="og-timeline__item">
    <span class="og-timeline__marker" aria-hidden="true"></span>
    <time class="og-timeline__time" datetime="2025-01">Jan to Jul 2025</time>
    <div class="og-timeline__content">
      <div class="og-timeline__head">
        <div>
          <h3 class="og-timeline__title">Software Developer Intern</h3>
          <p class="og-timeline__sub">DeltaX <span class="og-badge">7 months</span></p>
        </div>
      </div>
      <p class="og-timeline__body">Built responsive interfaces, user authentication and faster database queries.</p>
    </div>
  </li>
</ol>`,
      },
    ],
    react: `import { Timeline } from '@og-ui/react';

<Timeline
  progress // the accent line fills as the page scrolls
  items={[
    {
      time: 'Aug 2025 to now',
      dateTime: '2025-08',
      current: true,
      logo: <img src="/deltax.svg" alt="DeltaX" width={56} height={56} />,
      title: 'Associate Product Developer',
      subtitle: 'DeltaX',
      badge: '1 yr 5 mo',
      points: ['Builds full-stack apps on C# and .NET.', 'Adds Elasticsearch for search.'],
    },
  ]}
/>`,
    keyboard: [
      'It is an ordered list, so screen readers announce the position. The marker is decoration (aria-hidden); aria-current="step" marks the current role.',
      'With data-og-timeline-progress the line and markers follow the scroll position; under reduced motion, or without JavaScript, the line shows filled and nothing moves.',
    ],
    notes: ['Give a logo an alt (the company name) and its real width and height. The frame contains it, so any aspect ratio works.'],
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
    <button class="og-button og-button--icon" data-og-carousel-prev aria-label="Previous slide">‹</button>
    <div class="og-carousel__dots">
      <button class="og-carousel__dot" aria-label="Slide 1" aria-current="true"></button>
      <button class="og-carousel__dot" aria-label="Slide 2" aria-current="false"></button>
      <button class="og-carousel__dot" aria-label="Slide 3" aria-current="false"></button>
    </div>
    <button class="og-button og-button--icon" data-og-carousel-next aria-label="Next slide">›</button>
  </div>
</div>`,
      },
    ],
    react: `import { Carousel } from '@og-ui/react';

<Carousel label="Projects" slides={[<Card1 />, <Card2 />, <Card3 />]} />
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
      },
      {
        label: 'Phone',
        html: `<figure class="og-frame og-frame--phone"><img src="/images/hero-mountain.jpg" alt="A mountain ridge at dawn" width="400" height="640" style="aspect-ratio: 9 / 16; object-fit: cover" /></figure>`,
      },
    ],
    react: `import { Frame } from '@og-ui/react';

<Frame variant="browser"><img src="/shot.webp" alt="The dashboard" width={1440} height={900} /></Frame>
<Frame variant="phone" href="/project"><img src="/app.webp" alt="The Today screen" width={430} height={907} /></Frame>`,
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
        <span class="og-hover-list__main"><span class="og-hover-list__title">ReadPath</span><span class="og-hover-list__tags"><span>Go</span><span>PostgreSQL</span><span>MCP</span></span></span>
        <span class="og-hover-list__cta">View project <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg></span>
      </a>
      <figure class="og-hover-list__preview" aria-hidden="true"><img src="/images/studio-workspace.jpg" alt="" width="640" height="400" /></figure>
    </li>
    <li class="og-hover-list__item">
      <a class="og-hover-list__link" href="#">
        <span class="og-hover-list__main"><span class="og-hover-list__title">Donna</span><span class="og-hover-list__tags"><span>Expo</span><span>Go</span><span>MCP</span></span></span>
        <span class="og-hover-list__cta">View project <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg></span>
      </a>
      <figure class="og-hover-list__preview" aria-hidden="true"><img src="/images/architecture-minimal.jpg" alt="" width="640" height="400" /></figure>
    </li>
    <li class="og-hover-list__item">
      <a class="og-hover-list__link" href="#">
        <span class="og-hover-list__main"><span class="og-hover-list__title">OG UI</span><span class="og-hover-list__tags"><span>TypeScript</span><span>Design tokens</span></span></span>
        <span class="og-hover-list__cta">View project <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg></span>
      </a>
      <figure class="og-hover-list__preview" aria-hidden="true"><img src="/images/abstract-glass.jpg" alt="" width="640" height="400" /></figure>
    </li>
  </ul>
</div>`,
      },
    ],
    react: `import { HoverList } from '@og-ui/react';

<HoverList
  items={[
    {
      title: 'ReadPath',
      href: '/projects/readpath',
      tags: ['Go', 'PostgreSQL', 'MCP'],
      preview: <img src="/readpath.webp" alt="" width={640} height={400} />,
    },
  ]}
  linkComponent={NextLink}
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
  Our docs live at
  <a class="og-link og-link-preview" href="#">ui.ogom.in<span class="og-link-preview__card" aria-hidden="true"><img src="/images/studio-workspace.jpg" alt="" width="640" height="400" /></span></a>
  and the code at
  <a class="og-link og-link-preview" href="#">GitHub<span class="og-link-preview__card" aria-hidden="true"><img src="/images/architecture-minimal.jpg" alt="" width="640" height="400" /></span></a>.
</p>`,
      },
    ],
    react: `import { LinkPreview } from '@og-ui/react';

<p>
  Read the docs at{' '}
  <LinkPreview href="https://ui.ogom.in" preview={<img src="/ui-home.webp" alt="" width={640} height={400} />}>
    ui.ogom.in
  </LinkPreview>.
</p>`,
    keyboard: [
      'It is a normal link: Tab focuses it and Enter follows it. Focus shows the preview too, so keyboard users get the same picture.',
      'The picture is decoration (aria-hidden, empty alt), so the link text must make sense alone. Touch screens have no hover, so they get the plain link.',
      'The card leans half as far as the pointer from the link middle, stays 8px inside the screen, and opens below the link when there is no room above.',
    ],
    notes: ['OG UI makes no network calls. To preview a live page, save a screenshot of it at build time and point the image at that file.'],
  },
];

export const groups = ['Actions & display', 'Forms', 'Overlays', 'Feedback', 'Navigation & data', 'Motion & layout', 'Site & pages'] as const;
export const bySlug = (slug: string) => components.find((c) => c.slug === slug);

/** Replace {id} so every rendered copy of a snippet has its own ids. */
export const withIds = (html: string, id: string) => html.replaceAll('{id}', id);
