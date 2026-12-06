// One entry per component. The docs pages, the all-themes grid and /llms-full.txt all render
// from this file. `{id}` in HTML is replaced with a unique id per rendered copy.

export interface Variant {
  label: string;
  html: string;
}

export interface ComponentDoc {
  slug: string;
  title: string;
  group: 'Actions & display' | 'Forms' | 'Overlays' | 'Feedback' | 'Navigation & data' | 'Motion & layout';
  summary: string;
  variants: Variant[];
  react: string;
  keyboard: string[];
  /** Notes for screen readers and markup rules. */
  notes?: string[];
  /** CLI name when it differs from the slug. */
  install?: string;
}

export const components: ComponentDoc[] = [
  // Actions & display -------------------------------------------------------
  {
    slug: 'button',
    title: 'Button',
    group: 'Actions & display',
    summary: 'Actions. Default, primary, ghost and danger, in three sizes, plus a square icon button.',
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
    variants: [
      {
        label: 'Initials and sizes',
        html: `<span class="og-avatar og-avatar--sm og-avatar--1" role="img" aria-label="Asha Rao">AR</span>
<span class="og-avatar og-avatar--2" role="img" aria-label="Omkar Lande">OL</span>
<span class="og-avatar og-avatar--lg og-avatar--3" role="img" aria-label="Dev Mehta">DM</span>`,
      },
      {
        label: 'Group',
        html: `<div class="og-avatar-group">
  <span class="og-avatar og-avatar--4" role="img" aria-label="Kiran Shah">KS</span>
  <span class="og-avatar og-avatar--5" role="img" aria-label="Lena Park">LP</span>
  <span class="og-avatar og-avatar--6" role="img" aria-label="Sam Ito">SI</span>
</div>`,
      },
    ],
    react: `import { Avatar } from '@og-ui/react';

<Avatar name="Omkar Lande" color={2} />
<Avatar name="Asha Rao" src="/asha.jpg" size="lg" />`,
    keyboard: ['Not focusable. Initials avatars carry role="img" and the full name as aria-label; photos use alt.'],
  },
  {
    slug: 'card',
    title: 'Card',
    group: 'Actions & display',
    summary: 'The raised surface for grouped content, with header, body and footer slots and six palette tints.',
    variants: [
      {
        label: 'Card',
        html: `<article class="og-card" style="max-width: 22rem">
  <header class="og-card__header">
    <h3 class="og-card__title">Invoice #1042</h3>
    <p class="og-card__description">Acme Ltd · due in 12 days</p>
  </header>
  <div class="og-card__body">₹4,200 for design work in November.</div>
  <footer class="og-card__footer">
    <span class="og-badge og-badge--warning">Pending</span>
    <button class="og-button og-button--primary og-button--sm">Send</button>
  </footer>
</article>`,
      },
      {
        label: 'Tints',
        html: `<article class="og-card og-card--tint-1" style="max-width: 14rem"><h3 class="og-card__title">Roadmap</h3><p class="og-card__description">12 open items</p></article>
<article class="og-card og-card--tint-3" style="max-width: 14rem"><h3 class="og-card__title">Revenue</h3><p class="og-card__description">Up 8% this month</p></article>`,
      },
    ],
    react: `import { Card, Button } from '@og-ui/react';

<Card
  title="Invoice #1042"
  description="Acme Ltd · due in 12 days"
  footer={<Button variant="primary" size="sm">Send</Button>}
>
  ₹4,200 for design work in November.
</Card>`,
    keyboard: ['Not focusable itself; Tab moves through the controls inside.'],
  },
  {
    slug: 'surface',
    title: 'Surface',
    group: 'Actions & display',
    summary: 'The three materials every theme defines: raised, inset and overlay. Build your own components on them.',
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
    variants: [
      {
        label: 'Field',
        html: `<label class="og-field" style="max-width: 20rem">
  <span class="og-label">Email</span>
  <input class="og-input" type="email" placeholder="you@example.com" />
  <span class="og-hint">We never share it.</span>
</label>`,
      },
      {
        label: 'Invalid and multiline',
        html: `<label class="og-field" style="max-width: 20rem">
  <span class="og-label">Company</span>
  <input class="og-input" aria-invalid="true" aria-describedby="{id}-err" value="?" />
  <span class="og-hint" id="{id}-err">Enter your company name.</span>
</label>
<label class="og-field" style="max-width: 20rem">
  <span class="og-label">Notes</span>
  <textarea class="og-input og-input--multiline" placeholder="Anything we should know?"></textarea>
</label>`,
      },
    ],
    react: `import { Input } from '@og-ui/react';

<Input label="Email" type="email" hint="We never share it." />
<Input label="Company" invalid aria-describedby="company-err" />`,
    keyboard: ['Native input: Tab to focus, typing as usual.'],
    notes: ['Link the error text with aria-describedby so screen readers read it with the field.'],
  },
  {
    slug: 'select',
    title: 'Select',
    group: 'Forms',
    summary: 'A styled native <select>: keyboard, mobile pickers and screen readers work for free.',
    variants: [
      {
        label: 'Select',
        html: `<label class="og-field" style="max-width: 16rem">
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
    variants: [
      {
        label: 'Checkboxes',
        html: `<label class="og-check"><input type="checkbox" class="og-checkbox" checked /> Email me receipts</label>
<label class="og-check"><input type="checkbox" class="og-checkbox" /> Weekly summary</label>
<label class="og-check"><input type="checkbox" class="og-checkbox" disabled /> Disabled</label>`,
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
    variants: [
      {
        label: 'Switch',
        html: `<label class="og-check"><input type="checkbox" role="switch" class="og-switch" checked /> Notifications</label>
<label class="og-check"><input type="checkbox" role="switch" class="og-switch" /> Dark sidebar</label>`,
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
    variants: [
      {
        label: 'Slider',
        html: `<label class="og-field" style="max-width: 20rem">
  <span class="og-label">Volume</span>
  <input type="range" class="og-slider" min="0" max="100" value="62" />
</label>`,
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
        label: 'Drawer',
        html: `<button class="og-button" data-og-open="{id}">Filters</button>
<dialog class="og-dialog og-drawer" id="{id}" aria-labelledby="{id}-t">
  <header class="og-dialog__header">
    <h2 class="og-dialog__title" id="{id}-t">Filters</h2>
    <button class="og-dialog__close" data-og-close aria-label="Close"></button>
  </header>
  <div class="og-dialog__body">
    <label class="og-check"><input type="checkbox" class="og-checkbox" checked /> Paid</label>
    <label class="og-check"><input type="checkbox" class="og-checkbox" /> Overdue</label>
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
    variants: [
      {
        label: 'Popover',
        html: `<button class="og-button" popovertarget="{id}">Share</button>
<div popover id="{id}" class="og-popover">
  <strong>Share this project</strong>
  <p>Anyone with the link can view it.</p>
</div>`,
      },
      {
        label: 'Menu',
        html: `<button class="og-button" popovertarget="{id}" aria-haspopup="menu">Actions ▾</button>
<div popover id="{id}" class="og-popover og-menu" role="menu" aria-label="Project actions">
  <button class="og-menu__item" role="menuitem">Rename</button>
  <button class="og-menu__item" role="menuitem">Duplicate</button>
  <hr class="og-menu__separator" />
  <button class="og-menu__item og-menu__item--danger" role="menuitem">Delete</button>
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
    summary: 'Notifications in one polite live region; errors use role="alert". They pause while hovered or focused.',
    variants: [
      {
        label: 'Trigger a toast',
        html: `<button class="og-button" onclick="window.ogToast?.('Invoice sent', { variant: 'success', description: 'Acme Ltd will get it in a minute.' })">Success toast</button>
<button class="og-button" onclick="window.ogToast?.('Payment failed', { variant: 'danger', description: 'The card was declined.' })">Error toast</button>`,
      },
    ],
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
    summary: 'Inline messages in four tones.',
    variants: [
      {
        label: 'Tones',
        html: `<div class="og-alert og-alert--success" role="status"><p class="og-alert__title">Payment received</p><p class="og-alert__description">₹4,200 from Acme Ltd landed in your account.</p></div>
<div class="og-alert og-alert--warning" role="status"><p class="og-alert__title">Card expires soon</p><p class="og-alert__description">Update it before 1 January.</p></div>
<div class="og-alert og-alert--danger" role="alert"><p class="og-alert__title">Sync failed</p><p class="og-alert__description">We’ll retry in 5 minutes.</p></div>`,
      },
    ],
    react: `import { Alert } from '@og-ui/react';

<Alert variant="warning" title="Card expires soon">Update it before 1 January.</Alert>`,
    keyboard: ['Not focusable. role="status" is announced politely; use role="alert" only for urgent errors.'],
  },
  {
    slug: 'progress',
    title: 'Progress',
    group: 'Feedback',
    summary: 'A native <progress>; leave out value for an indeterminate bar.',
    variants: [
      {
        label: 'Determinate and indeterminate',
        html: `<progress class="og-progress" value="40" max="100" aria-label="Upload"></progress>
<progress class="og-progress" aria-label="Loading"></progress>`,
      },
    ],
    react: `import { Progress } from '@og-ui/react';

<Progress value={40} aria-label="Upload" />`,
    keyboard: ['Not focusable. Give it an aria-label.'],
  },
  {
    slug: 'skeleton',
    title: 'Skeleton',
    group: 'Feedback',
    summary: 'Placeholders while content loads.',
    variants: [
      {
        label: 'Shapes',
        html: `<div aria-busy="true" style="display: flex; gap: 0.75rem; align-items: center; width: 100%; max-width: 22rem">
  <div class="og-skeleton og-skeleton--circle" style="width: 2.5rem; height: 2.5rem"></div>
  <div style="flex: 1; display: grid; gap: 0.5rem">
    <div class="og-skeleton og-skeleton--text" style="width: 70%"></div>
    <div class="og-skeleton og-skeleton--text" style="width: 45%"></div>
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
    variants: [
      {
        label: 'Tabs',
        html: `<div class="og-tabs" data-og-tabs style="width: 100%; max-width: 28rem">
  <div class="og-tabs__list" role="tablist" aria-label="Settings">
    <button class="og-tabs__tab" role="tab" aria-selected="true" aria-controls="{id}-1" id="{id}-1t">Profile</button>
    <button class="og-tabs__tab" role="tab" aria-selected="false" aria-controls="{id}-2" id="{id}-2t" tabindex="-1">Billing</button>
    <button class="og-tabs__tab" role="tab" aria-selected="false" aria-controls="{id}-3" id="{id}-3t" tabindex="-1">Team</button>
  </div>
  <div class="og-tabs__panel" role="tabpanel" id="{id}-1" aria-labelledby="{id}-1t" tabindex="0">Name, photo and timezone.</div>
  <div class="og-tabs__panel" role="tabpanel" id="{id}-2" aria-labelledby="{id}-2t" tabindex="0" hidden>Plan, payment method and invoices.</div>
  <div class="og-tabs__panel" role="tabpanel" id="{id}-3" aria-labelledby="{id}-3t" tabindex="0" hidden>Invite people and manage roles.</div>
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
    variants: [
      {
        label: 'One open at a time',
        html: `<div class="og-accordion" style="width: 100%; max-width: 28rem">
  <details name="{id}" open><summary>What is OG UI?</summary><div class="og-accordion__content">One component library with seven design themes.</div></details>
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
    summary: 'Data tables that scroll sideways on small screens; compact density tightens rows.',
    variants: [
      {
        label: 'Table',
        html: `<div class="og-table-wrap" style="width: 100%">
  <table class="og-table">
    <thead><tr><th>Invoice</th><th>Client</th><th>Status</th><th class="og-table__num">Amount</th></tr></thead>
    <tbody>
      <tr><td>#1042</td><td>Acme Ltd</td><td><span class="og-badge og-badge--warning">Pending</span></td><td class="og-table__num">₹4,200</td></tr>
      <tr><td>#1041</td><td>Northwind</td><td><span class="og-badge og-badge--success">Paid</span></td><td class="og-table__num">₹12,800</td></tr>
      <tr><td>#1040</td><td>Globex</td><td><span class="og-badge og-badge--danger">Overdue</span></td><td class="og-table__num">₹2,150</td></tr>
    </tbody>
  </table>
</div>`,
      },
    ],
    react: `import { Table } from '@og-ui/react';

<Table>
  <thead><tr><th>Invoice</th><th className="og-table__num">Amount</th></tr></thead>
  <tbody><tr><td>#1042</td><td className="og-table__num">₹4,200</td></tr></tbody>
</Table>`,
    keyboard: ['A plain table: screen readers navigate it with their table commands. Use <th> for headers.'],
  },
  {
    slug: 'pagination',
    title: 'Pagination',
    group: 'Navigation & data',
    summary: 'Page links in a labelled nav with the current page marked.',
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
    summary: 'An endless row of logos, quotes or cards. Pauses on hover and focus, rests under reduced motion.',
    variants: [
      {
        label: 'Logos with a pause button',
        html: `<div style="display: grid; gap: 0.75rem; width: 100%">
  <div class="og-marquee" id="{id}-row" style="--og-marquee-duration: 24s">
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
  </div>
  <div><button class="og-button og-button--sm" data-og-pause="{id}-row" aria-pressed="false">Pause</button></div>
</div>`,
      },
    ],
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
    variants: [
      {
        label: 'Figures',
        html: `<div style="display: flex; gap: 2.5rem; flex-wrap: wrap; font-size: 2rem; font-weight: 600">
  <span class="og-ticker" data-og-ticker>₹12,800</span>
  <span class="og-ticker" data-og-ticker>99.9%</span>
  <span class="og-ticker" data-og-ticker>392 pairs</span>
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
    variants: [
      {
        label: 'Cards (move the pointer over them)',
        html: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem; width: 100%">
  <article class="og-card og-spotlight">
    <h3 class="og-card__title">Seven themes</h3>
    <p class="og-card__description">One attribute switches every component.</p>
  </article>
  <article class="og-card og-spotlight">
    <h3 class="og-card__title">3 KB of script</h3>
    <p class="og-card__description">Menus, tabs, sliders and toasts. The rest is CSS.</p>
  </article>
</div>`,
      },
    ],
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
    variants: [
      {
        label: 'Pricing tier',
        html: `<article class="og-card og-beam" style="max-width: 20rem">
  <header class="og-card__header">
    <h3 class="og-card__title">Team</h3>
    <p class="og-card__description">₹2,400 a month for 10 seats</p>
  </header>
  <footer class="og-card__footer"><button class="og-button og-button--primary og-button--block">Choose Team</button></footer>
</article>`,
      },
    ],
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
    summary: 'A feature grid of unequal tiles: wide, tall and large cards on four columns, stacking on phones.',
    variants: [
      {
        label: 'Features',
        html: `<div class="og-bento" style="width: 100%">
  <article class="og-card og-bento__item og-bento__item--large og-spotlight">
    <h3 class="og-card__title">Seven themes, one markup</h3>
    <p class="og-card__description">Clean, glass, liquid glass, neumorphism, clay, brutal and aurora.</p>
  </article>
  <article class="og-card og-bento__item og-bento__item--wide">
    <h3 class="og-card__title">Light and dark</h3>
    <p class="og-card__description">Follows the system or a data-og-mode attribute.</p>
  </article>
  <article class="og-card og-bento__item">
    <h3 class="og-card__title">AA contrast</h3>
    <p class="og-card__description"><span class="og-ticker" data-og-ticker>392</span> pairs checked.</p>
  </article>
  <article class="og-card og-bento__item">
    <h3 class="og-card__title">Any accent</h3>
    <p class="og-card__description">One --og-accent re-tints every theme.</p>
  </article>
</div>`,
      },
    ],
    react: `import { Bento, BentoItem } from '@og-ui/react';

<Bento>
  <BentoItem size="large" spotlight title="Seven themes, one markup" />
  <BentoItem size="wide" title="Light and dark" />
  <BentoItem title="AA contrast" />
</Bento>`,
    keyboard: ['Tiles keep source order for screen readers and the keyboard; grid-auto-flow: dense only fills visual gaps, so write tiles in reading order.'],
  },
];

export const groups = ['Actions & display', 'Forms', 'Overlays', 'Feedback', 'Navigation & data', 'Motion & layout'] as const;
export const bySlug = (slug: string) => components.find((c) => c.slug === slug);

/** Replace {id} so every rendered copy of a snippet has its own ids. */
export const withIds = (html: string, id: string) => html.replaceAll('{id}', id);
