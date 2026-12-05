(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,57896,a=>{var b=a.i(37622),c=a.i(45317),d=a.i(84289),e=a.i(57084);a.s(["AllThemes",0,function({html:a}){let{mode:f}=(0,e.usePreviewTheme)();return(0,b.jsx)("div",{className:"d-grid-themes",children:c.f.map(c=>(0,b.jsxs)("section",{className:"d-theme-tile","aria-label":c.label,children:[(0,b.jsx)("h3",{className:"d-theme-tile__name",children:c.label}),(0,b.jsx)(d.Preview,{html:a,theme:c.name,mode:f,className:"d-preview d-preview--tile"})]},c.name))})}])},46967,a=>{var b=a.i(37622),c=a.i(40453);function d({text:a}){let[e,f]=(0,c.useState)(!1);return(0,b.jsx)("button",{type:"button",className:"d-copy",onClick:async()=>{try{await navigator.clipboard.writeText(a),f(!0),setTimeout(()=>f(!1),1500)}catch{}},children:(0,b.jsx)("span",{"aria-live":"polite",children:e?"Copied":"Copy"})})}a.s(["CodeBlock",0,function({code:a,lang:c}){return(0,b.jsxs)("div",{className:"d-code",children:[(0,b.jsxs)("div",{className:"d-code__bar",children:[(0,b.jsx)("span",{className:"d-code__lang",children:c}),(0,b.jsx)(d,{text:a})]}),(0,b.jsx)("pre",{children:(0,b.jsx)("code",{children:a})})]})}])},84289,a=>{var b=a.i(37622),c=a.i(40453),d=a.i(8775),e=a.i(64910),f=a.i(57084);a.s(["Preview",0,function({html:a,theme:g,mode:h,className:i}){let j=(0,f.usePreviewTheme)(),k=(0,c.useRef)(null),l="p"+(0,c.useId)().replace(/[^a-zA-Z0-9]/g,"");return(0,c.useEffect)(()=>{k.current&&(0,d.W)(k.current)},[a]),(0,b.jsx)("div",{ref:k,className:i??"d-preview","data-og-theme":g??j.theme,"data-og-mode":h??j.mode,dangerouslySetInnerHTML:{__html:(0,e._)(a,l)}})}])},62741,a=>{var b=a.i(37622),c=a.i(45317),d=a.i(57084);a.s(["ThemeBar",0,function({compact:a}){let{theme:e,mode:f,setTheme:g,setMode:h}=(0,d.usePreviewTheme)();return(0,b.jsxs)("div",{className:a?"d-themebar d-themebar--compact":"d-themebar",children:[(0,b.jsx)("div",{className:"d-pills",role:"group","aria-label":"Preview theme",children:c.f.map(a=>(0,b.jsx)("button",{type:"button",className:"d-pill","aria-pressed":a.name===e,onClick:()=>g(a.name),children:a.label.split(" / ")[0]},a.name))}),(0,b.jsx)("div",{className:"d-pills",role:"group","aria-label":"Preview mode",children:["light","dark"].map(a=>(0,b.jsx)("button",{type:"button",className:"d-pill","aria-pressed":a===f,onClick:()=>h(a),children:"light"===a?"Light":"Dark"},a))})]})}])},64910,a=>{let b=[{slug:"button",title:"Button",group:"Actions & display",summary:"Actions. Default, primary, ghost and danger, in three sizes, plus a square icon button.",variants:[{label:"Variants",html:`<button class="og-button og-button--primary">Save changes</button>
<button class="og-button">Cancel</button>
<button class="og-button og-button--ghost">Skip</button>
<button class="og-button og-button--danger">Delete</button>`},{label:"Sizes",html:`<button class="og-button og-button--primary og-button--sm">Small</button>
<button class="og-button og-button--primary">Medium</button>
<button class="og-button og-button--primary og-button--lg">Large</button>`},{label:"Icon and disabled",html:`<button class="og-button og-button--icon" aria-label="Copy link">⧉</button>
<button class="og-button" disabled>Disabled</button>`}],react:`import { Button } from '@og-ui/react';

<Button variant="primary">Save changes</Button>
<Button variant="ghost" size="sm">Skip</Button>
<Button icon aria-label="Copy link">⧉</Button>`,keyboard:["Tab focuses it; Enter and Space activate it (native <button>).","An icon button needs an aria-label."]},{slug:"badge",title:"Badge",group:"Actions & display",summary:"Short status labels and tags, in status colours or the theme’s six palette colours.",variants:[{label:"Status",html:`<span class="og-badge og-badge--success">Paid</span>
<span class="og-badge og-badge--warning">Pending</span>
<span class="og-badge og-badge--danger">Overdue</span>
<span class="og-badge og-badge--accent">Draft</span>
<span class="og-badge og-badge--accent og-badge--solid">Pro</span>`},{label:"Palette",html:`<span class="og-badge og-badge--1">Design</span>
<span class="og-badge og-badge--2">Marketing</span>
<span class="og-badge og-badge--3">Finance</span>
<span class="og-badge og-badge--4">Ops</span>
<span class="og-badge og-badge--5">Research</span>
<span class="og-badge og-badge--6">Support</span>`}],react:`import { Badge } from '@og-ui/react';

<Badge variant="success">Paid</Badge>
<Badge variant={3}>Finance</Badge>
<Badge variant="accent" solid>Pro</Badge>`,keyboard:["Not focusable. Don’t make a badge the only way to tell a state: say it in text too."],notes:["--solid is meant for --accent; other colours with --solid aren’t contrast-checked."]},{slug:"avatar",title:"Avatar",group:"Actions & display",summary:"A photo or initials in a palette colour, in three sizes, and a stacked group.",variants:[{label:"Initials and sizes",html:`<span class="og-avatar og-avatar--sm og-avatar--1" role="img" aria-label="Asha Rao">AR</span>
<span class="og-avatar og-avatar--2" role="img" aria-label="Omkar Lande">OL</span>
<span class="og-avatar og-avatar--lg og-avatar--3" role="img" aria-label="Dev Mehta">DM</span>`},{label:"Group",html:`<div class="og-avatar-group">
  <span class="og-avatar og-avatar--4" role="img" aria-label="Kiran Shah">KS</span>
  <span class="og-avatar og-avatar--5" role="img" aria-label="Lena Park">LP</span>
  <span class="og-avatar og-avatar--6" role="img" aria-label="Sam Ito">SI</span>
</div>`}],react:`import { Avatar } from '@og-ui/react';

<Avatar name="Omkar Lande" color={2} />
<Avatar name="Asha Rao" src="/asha.jpg" size="lg" />`,keyboard:['Not focusable. Initials avatars carry role="img" and the full name as aria-label; photos use alt.']},{slug:"card",title:"Card",group:"Actions & display",summary:"The raised surface for grouped content, with header, body and footer slots and six palette tints.",variants:[{label:"Card",html:`<article class="og-card" style="max-width: 22rem">
  <header class="og-card__header">
    <h3 class="og-card__title">Invoice #1042</h3>
    <p class="og-card__description">Acme Ltd \xb7 due in 12 days</p>
  </header>
  <div class="og-card__body">₹4,200 for design work in November.</div>
  <footer class="og-card__footer">
    <span class="og-badge og-badge--warning">Pending</span>
    <button class="og-button og-button--primary og-button--sm">Send</button>
  </footer>
</article>`},{label:"Tints",html:`<article class="og-card og-card--tint-1" style="max-width: 14rem"><h3 class="og-card__title">Roadmap</h3><p class="og-card__description">12 open items</p></article>
<article class="og-card og-card--tint-3" style="max-width: 14rem"><h3 class="og-card__title">Revenue</h3><p class="og-card__description">Up 8% this month</p></article>`}],react:`import { Card, Button } from '@og-ui/react';

<Card
  title="Invoice #1042"
  description="Acme Ltd \xb7 due in 12 days"
  footer={<Button variant="primary" size="sm">Send</Button>}
>
  ₹4,200 for design work in November.
</Card>`,keyboard:["Not focusable itself; Tab moves through the controls inside."]},{slug:"surface",title:"Surface",group:"Actions & display",summary:"The three materials every theme defines: raised, inset and overlay. Build your own components on them.",variants:[{label:"Materials",html:`<div class="og-surface" style="padding: 1rem 1.25rem">Raised</div>
<div class="og-surface og-surface--inset" style="padding: 1rem 1.25rem">Inset</div>
<div class="og-surface og-surface--overlay" style="padding: 1rem 1.25rem">Overlay</div>`}],react:`// No wrapper needed: use the classes.
<div className="og-surface og-surface--inset">…</div>`,keyboard:["Presentational only."]},{slug:"input",title:"Input",group:"Forms",summary:"Text fields and textareas with a visible label, hint and invalid state.",variants:[{label:"Field",html:`<label class="og-field" style="max-width: 20rem">
  <span class="og-label">Email</span>
  <input class="og-input" type="email" placeholder="you@example.com" />
  <span class="og-hint">We never share it.</span>
</label>`},{label:"Invalid and multiline",html:`<label class="og-field" style="max-width: 20rem">
  <span class="og-label">Company</span>
  <input class="og-input" aria-invalid="true" aria-describedby="{id}-err" value="?" />
  <span class="og-hint" id="{id}-err">Enter your company name.</span>
</label>
<label class="og-field" style="max-width: 20rem">
  <span class="og-label">Notes</span>
  <textarea class="og-input og-input--multiline" placeholder="Anything we should know?"></textarea>
</label>`}],react:`import { Input } from '@og-ui/react';

<Input label="Email" type="email" hint="We never share it." />
<Input label="Company" invalid aria-describedby="company-err" />`,keyboard:["Native input: Tab to focus, typing as usual."],notes:["Link the error text with aria-describedby so screen readers read it with the field."]},{slug:"select",title:"Select",group:"Forms",summary:"A styled native <select>: keyboard, mobile pickers and screen readers work for free.",variants:[{label:"Select",html:`<label class="og-field" style="max-width: 16rem">
  <span class="og-label">Plan</span>
  <span class="og-select"><select><option>Free</option><option selected>Pro</option><option>Team</option></select></span>
</label>`}],react:`import { Select } from '@og-ui/react';

<Select label="Plan" defaultValue="pro">
  <option value="free">Free</option>
  <option value="pro">Pro</option>
</Select>`,keyboard:["Tab focuses; arrow keys change the value; Alt+Down (Windows) or Space opens the list."]},{slug:"checkbox",title:"Checkbox and radio",group:"Forms",summary:"Native checkboxes and radios, restyled, including the indeterminate state and radio groups.",variants:[{label:"Checkboxes",html:`<label class="og-check"><input type="checkbox" class="og-checkbox" checked /> Email me receipts</label>
<label class="og-check"><input type="checkbox" class="og-checkbox" /> Weekly summary</label>
<label class="og-check"><input type="checkbox" class="og-checkbox" disabled /> Disabled</label>`},{label:"Radio group",html:`<fieldset class="og-radio-group og-radio-group--row">
  <legend class="og-label">Billing</legend>
  <label class="og-check"><input type="radio" name="{id}" class="og-radio" checked /> Monthly</label>
  <label class="og-check"><input type="radio" name="{id}" class="og-radio" /> Yearly</label>
</fieldset>`}],react:`import { Checkbox } from '@og-ui/react';

<Checkbox label="Email me receipts" defaultChecked />
<Checkbox label="Select all" indeterminate />`,keyboard:["Space toggles a checkbox.","A radio group is one Tab stop; arrow keys move and select within it."],notes:["Group radios in a fieldset with a legend so the group name is announced."]},{slug:"switch",title:"Switch",group:"Forms",summary:'An on/off setting that applies at once: a checkbox with role="switch".',variants:[{label:"Switch",html:`<label class="og-check"><input type="checkbox" role="switch" class="og-switch" checked /> Notifications</label>
<label class="og-check"><input type="checkbox" role="switch" class="og-switch" /> Dark sidebar</label>`}],react:`import { Switch } from '@og-ui/react';

<Switch label="Notifications" defaultChecked />`,keyboard:["Space toggles. Screen readers announce “switch, on/off”."]},{slug:"slider",title:"Slider",group:"Forms",summary:"A native range input whose filled track follows the thumb.",variants:[{label:"Slider",html:`<label class="og-field" style="max-width: 20rem">
  <span class="og-label">Volume</span>
  <input type="range" class="og-slider" min="0" max="100" value="62" />
</label>`}],react:`import { Slider } from '@og-ui/react';

<Slider label="Volume" defaultValue={62} />`,keyboard:["Arrow keys step by 1; Page Up/Down by 10%; Home and End jump to the ends."],notes:["Add aria-valuetext when the number needs a unit (“62 percent”).","og-ui.js keeps the fill in sync while dragging."]},{slug:"dialog",title:"Dialog and drawer",group:"Overlays",summary:"Modal <dialog>: the browser traps focus, handles Esc and returns focus to the trigger. Drawers slide from an edge.",variants:[{label:"Dialog",html:`<button class="og-button og-button--danger" data-og-open="{id}">Delete project</button>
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
</dialog>`},{label:"Drawer",html:`<button class="og-button" data-og-open="{id}">Filters</button>
<dialog class="og-dialog og-drawer" id="{id}" aria-labelledby="{id}-t">
  <header class="og-dialog__header">
    <h2 class="og-dialog__title" id="{id}-t">Filters</h2>
    <button class="og-dialog__close" data-og-close aria-label="Close"></button>
  </header>
  <div class="og-dialog__body">
    <label class="og-check"><input type="checkbox" class="og-checkbox" checked /> Paid</label>
    <label class="og-check"><input type="checkbox" class="og-checkbox" /> Overdue</label>
  </div>
</dialog>`}],react:`import { Dialog, Button } from '@og-ui/react';

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Delete project</Button>
<Dialog
  open={open}
  onOpenChange={setOpen}
  title="Delete project?"
  description="This removes all 24 files."
  footer={<Button variant="danger" data-og-close="delete">Delete</Button>}
/>
// Drawer: <Dialog drawer="left" …>`,keyboard:["Opening moves focus into the dialog (first focusable control).","Tab stays inside; the page behind is inert.","Esc closes; focus returns to the button that opened it.","Buttons with data-og-close close it; clicking the backdrop closes it."],notes:["For destructive dialogs consider autofocus on Cancel."]},{slug:"popover",title:"Popover and menu",group:"Overlays",summary:'Native popover API (light dismiss, Esc, top layer), placed next to its trigger. A menu is a popover with role="menu".',variants:[{label:"Popover",html:`<button class="og-button" popovertarget="{id}">Share</button>
<div popover id="{id}" class="og-popover">
  <strong>Share this project</strong>
  <p>Anyone with the link can view it.</p>
</div>`},{label:"Menu",html:`<button class="og-button" popovertarget="{id}" aria-haspopup="menu">Actions ▾</button>
<div popover id="{id}" class="og-popover og-menu" role="menu" aria-label="Project actions">
  <button class="og-menu__item" role="menuitem">Rename</button>
  <button class="og-menu__item" role="menuitem">Duplicate</button>
  <hr class="og-menu__separator" />
  <button class="og-menu__item og-menu__item--danger" role="menuitem">Delete</button>
</div>`}],react:`import { Popover, Menu, MenuItem, MenuSeparator, Button } from '@og-ui/react';

<Popover trigger={<Button>Share</Button>}>Anyone with the link can view it.</Popover>

<Menu trigger={<Button>Actions ▾</Button>} label="Project actions">
  <MenuItem onClick={rename}>Rename</MenuItem>
  <MenuSeparator />
  <MenuItem danger onClick={remove}>Delete</MenuItem>
</Menu>`,keyboard:["Enter or Space on the trigger opens it; a menu focuses its first item.","Menu: Down/Up move (and wrap), Home/End jump to the first/last item.","Esc closes and returns focus to the trigger; choosing an item does too.","Tab closes a menu and moves on."],install:"popover (menu: ogui add menu)"},{slug:"tooltip",title:"Tooltip",group:"Overlays",summary:"A CSS-only label on hover and keyboard focus. Esc hides it.",variants:[{label:"Tooltip",html:`<span class="og-tooltip" data-tip="Copy link"><button class="og-button og-button--icon" aria-label="Copy link">⧉</button></span>
<span class="og-tooltip" data-tip="Settings" data-tip-side="bottom"><button class="og-button og-button--icon" aria-label="Settings">⚙</button></span>`}],react:`// No wrapper needed:
<span className="og-tooltip" data-tip="Copy link">
  <Button icon aria-label="Copy link">⧉</Button>
</span>`,keyboard:["Shows on focus. Esc hides it without moving focus (WCAG 1.4.13); it returns after focus leaves."],notes:["The tooltip is decorative: put the same text in the control’s aria-label."]},{slug:"toast",title:"Toast",group:"Feedback",summary:'Notifications in one polite live region; errors use role="alert". They pause while hovered or focused.',variants:[{label:"Trigger a toast",html:`<button class="og-button" onclick="window.ogToast?.('Invoice sent', { variant: 'success', description: 'Acme Ltd will get it in a minute.' })">Success toast</button>
<button class="og-button" onclick="window.ogToast?.('Payment failed', { variant: 'danger', description: 'The card was declined.' })">Error toast</button>`}],react:`import { useToast } from '@og-ui/react';

const toast = useToast();
toast('Invoice sent', { variant: 'success', description: 'Acme Ltd will get it in a minute.' });`,keyboard:["Focus is never moved to a toast. The Dismiss button is reachable at the end of the page."],notes:["Toasts close after 4 s; use duration: 0 for anything people must act on (WCAG 2.2.1).","Call initOgUI() at start-up so the live region exists before the first toast."]},{slug:"alert",title:"Alert",group:"Feedback",summary:"Inline messages in four tones.",variants:[{label:"Tones",html:`<div class="og-alert og-alert--success" role="status"><p class="og-alert__title">Payment received</p><p class="og-alert__description">₹4,200 from Acme Ltd landed in your account.</p></div>
<div class="og-alert og-alert--warning" role="status"><p class="og-alert__title">Card expires soon</p><p class="og-alert__description">Update it before 1 January.</p></div>
<div class="og-alert og-alert--danger" role="alert"><p class="og-alert__title">Sync failed</p><p class="og-alert__description">We’ll retry in 5 minutes.</p></div>`}],react:`import { Alert } from '@og-ui/react';

<Alert variant="warning" title="Card expires soon">Update it before 1 January.</Alert>`,keyboard:['Not focusable. role="status" is announced politely; use role="alert" only for urgent errors.']},{slug:"progress",title:"Progress",group:"Feedback",summary:"A native <progress>; leave out value for an indeterminate bar.",variants:[{label:"Determinate and indeterminate",html:`<progress class="og-progress" value="40" max="100" aria-label="Upload"></progress>
<progress class="og-progress" aria-label="Loading"></progress>`}],react:`import { Progress } from '@og-ui/react';

<Progress value={40} aria-label="Upload" />`,keyboard:["Not focusable. Give it an aria-label."]},{slug:"skeleton",title:"Skeleton",group:"Feedback",summary:"Placeholders while content loads.",variants:[{label:"Shapes",html:`<div aria-busy="true" style="display: flex; gap: 0.75rem; align-items: center; width: 100%; max-width: 22rem">
  <div class="og-skeleton og-skeleton--circle" style="width: 2.5rem; height: 2.5rem"></div>
  <div style="flex: 1; display: grid; gap: 0.5rem">
    <div class="og-skeleton og-skeleton--text" style="width: 70%"></div>
    <div class="og-skeleton og-skeleton--text" style="width: 45%"></div>
  </div>
</div>`}],react:`import { Skeleton } from '@og-ui/react';

<Skeleton shape="circle" style={{ width: 40, height: 40 }} />
<Skeleton shape="text" style={{ width: '70%' }} />`,keyboard:["Hidden from screen readers; set aria-busy on the region that is loading."]},{slug:"tabs",title:"Tabs",group:"Navigation & data",summary:"WAI-ARIA tabs with automatic activation and roving focus.",variants:[{label:"Tabs",html:`<div class="og-tabs" data-og-tabs style="width: 100%; max-width: 28rem">
  <div class="og-tabs__list" role="tablist" aria-label="Settings">
    <button class="og-tabs__tab" role="tab" aria-selected="true" aria-controls="{id}-1" id="{id}-1t">Profile</button>
    <button class="og-tabs__tab" role="tab" aria-selected="false" aria-controls="{id}-2" id="{id}-2t" tabindex="-1">Billing</button>
    <button class="og-tabs__tab" role="tab" aria-selected="false" aria-controls="{id}-3" id="{id}-3t" tabindex="-1">Team</button>
  </div>
  <div class="og-tabs__panel" role="tabpanel" id="{id}-1" aria-labelledby="{id}-1t" tabindex="0">Name, photo and timezone.</div>
  <div class="og-tabs__panel" role="tabpanel" id="{id}-2" aria-labelledby="{id}-2t" tabindex="0" hidden>Plan, payment method and invoices.</div>
  <div class="og-tabs__panel" role="tabpanel" id="{id}-3" aria-labelledby="{id}-3t" tabindex="0" hidden>Invite people and manage roles.</div>
</div>`}],react:`import { Tabs } from '@og-ui/react';

<Tabs
  label="Settings"
  items={[
    { value: 'profile', label: 'Profile', content: 'Name, photo and timezone.' },
    { value: 'billing', label: 'Billing', content: 'Plan and invoices.' },
  ]}
  onValueChange={(v) => console.log(v)}
/>`,keyboard:['The tab list is one Tab stop (only the selected tab has tabindex="0").','Left/Right move between tabs and select them (Up/Down with aria-orientation="vertical"); they wrap.',"Home/End go to the first/last tab.","Tab moves from the tab list into the panel."]},{slug:"accordion",title:"Accordion",group:"Navigation & data",summary:"Native <details>: works without JavaScript. The same name keeps one item open.",variants:[{label:"One open at a time",html:`<div class="og-accordion" style="width: 100%; max-width: 28rem">
  <details name="{id}" open><summary>What is OG UI?</summary><div class="og-accordion__content">One component library with seven design themes.</div></details>
  <details name="{id}"><summary>Does it need React?</summary><div class="og-accordion__content">No. It’s CSS classes plus a 3 KB script; React wrappers are optional.</div></details>
  <details name="{id}"><summary>Is it accessible?</summary><div class="og-accordion__content">Every theme is contrast-checked and every component keyboard-tested.</div></details>
</div>`}],react:`import { Accordion, AccordionItem } from '@og-ui/react';

<Accordion single>
  <AccordionItem title="What is OG UI?" open>One library, seven themes.</AccordionItem>
  <AccordionItem title="Does it need React?">No.</AccordionItem>
</Accordion>`,keyboard:["Tab moves between headers; Enter or Space opens and closes."]},{slug:"table",title:"Table",group:"Navigation & data",summary:"Data tables that scroll sideways on small screens; compact density tightens rows.",variants:[{label:"Table",html:`<div class="og-table-wrap" style="width: 100%">
  <table class="og-table">
    <thead><tr><th>Invoice</th><th>Client</th><th>Status</th><th class="og-table__num">Amount</th></tr></thead>
    <tbody>
      <tr><td>#1042</td><td>Acme Ltd</td><td><span class="og-badge og-badge--warning">Pending</span></td><td class="og-table__num">₹4,200</td></tr>
      <tr><td>#1041</td><td>Northwind</td><td><span class="og-badge og-badge--success">Paid</span></td><td class="og-table__num">₹12,800</td></tr>
      <tr><td>#1040</td><td>Globex</td><td><span class="og-badge og-badge--danger">Overdue</span></td><td class="og-table__num">₹2,150</td></tr>
    </tbody>
  </table>
</div>`}],react:`import { Table } from '@og-ui/react';

<Table>
  <thead><tr><th>Invoice</th><th className="og-table__num">Amount</th></tr></thead>
  <tbody><tr><td>#1042</td><td className="og-table__num">₹4,200</td></tr></tbody>
</Table>`,keyboard:["A plain table: screen readers navigate it with their table commands. Use <th> for headers."]},{slug:"pagination",title:"Pagination",group:"Navigation & data",summary:"Page links in a labelled nav with the current page marked.",variants:[{label:"Pagination",html:`<nav class="og-pagination" aria-label="Pagination">
  <a class="og-pagination__item" href="#" aria-label="Previous page" aria-disabled="true">‹</a>
  <a class="og-pagination__item" href="#" aria-current="page">1</a>
  <a class="og-pagination__item" href="#">2</a>
  <a class="og-pagination__item" href="#">3</a>
  <span class="og-pagination__gap" aria-hidden="true">…</span>
  <a class="og-pagination__item" href="#">12</a>
  <a class="og-pagination__item" href="#" aria-label="Next page">›</a>
</nav>`}],react:`import { Pagination } from '@og-ui/react';

<Pagination page={page} pageCount={12} onPageChange={setPage} />
// or links: getHref={(p) => \`?page=$\{p}\`}`,keyboard:["Tab moves through the links; Enter follows one. A disabled link stays focusable but does nothing."]}];a.s(["H",0,["Actions & display","Forms","Overlays","Feedback","Navigation & data"],"W",0,b,"_",0,(a,b)=>a.replaceAll("{id}",b)])},45317,a=>{let b='Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',c='-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, "Segoe UI", sans-serif',d="Nunito, Quicksand, ui-rounded, ui-sans-serif, system-ui, sans-serif",e='"Space Grotesk", Archivo, ui-sans-serif, system-ui, sans-serif',f='"Geist Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',g={success:"#15803d",warning:"#b45309",danger:"#b91c1c"},h={success:"#22c55e",warning:"#f59e0b",danger:"#fc8181"},i=a=>`var(--og-accent, ${a})`,j=a=>`var(--og-accent-contrast, ${a})`,k="0 0 0 transparent",l=(a,b=55)=>`0 0 24px -4px color-mix(in oklab, var(--og-accent, ${a}) ${b}%, transparent)`,m=["#2563eb","#db2777","#059669","#d97706","#7c3aed","#0891b2"],n=["#60a5fa","#f472b6","#34d399","#fbbf24","#a78bfa","#22d3ee"],o={name:"clean",label:"Clean SaaS",description:"Crisp and quiet: hairline borders, soft shadows, lots of white space.",feel:{radius:{sm:"6px",md:"8px",lg:"12px",full:"9999px",control:"8px"},borderWidth:"1px",fontFamily:b,fontFamilyDisplay:b,fontFamilyMono:f,tintStrength:"14%",fontWeightStrong:"500",pressTransform:"translateY(1px)",hoverTransform:"none",duration:"150ms",easing:"cubic-bezier(0.2, 0, 0, 1)"},modes:{light:{color:{bg:"#fafafa",bgImage:"none",bgSize:"auto",text:"#0a0a0b",onTint:"#0a0a0b",textMuted:"#62626d",border:"#e4e4e7",accent:i("#4f46e5"),accentContrast:j("#ffffff"),accentBorder:"transparent",focusRing:i("#4f46e5"),...g,palette:[...m]},effect:{glow:k},surface:{raised:{bg:"#ffffff",bgSolid:"#ffffff",border:"#e4e4e7",shadow:"0 1px 2px rgba(10, 10, 11, 0.05)",backdrop:"none",highlight:"none"},inset:{bg:"#ffffff",bgSolid:"#ffffff",border:"#d4d4d8",shadow:"inset 0 1px 1px rgba(10, 10, 11, 0.04)",backdrop:"none",highlight:"none"},overlay:{bg:"#ffffff",bgSolid:"#ffffff",border:"#e4e4e7",shadow:"0 12px 32px -12px rgba(10, 10, 11, 0.22), 0 2px 6px rgba(10, 10, 11, 0.06)",backdrop:"none",highlight:"none"}}},dark:{color:{bg:"#09090b",bgImage:"none",bgSize:"auto",text:"#fafafa",onTint:"#fafafa",textMuted:"#a1a1aa",border:"#27272a",accent:i("#818cf8"),accentContrast:j("#0b0b1a"),accentBorder:"transparent",focusRing:i("#818cf8"),...h,palette:[...n]},effect:{glow:k},surface:{raised:{bg:"#18181b",bgSolid:"#18181b",border:"#27272a",shadow:"0 1px 2px rgba(0, 0, 0, 0.5)",backdrop:"none",highlight:"none"},inset:{bg:"#0f0f11",bgSolid:"#0f0f11",border:"#3f3f46",shadow:"inset 0 1px 2px rgba(0, 0, 0, 0.4)",backdrop:"none",highlight:"none"},overlay:{bg:"#18181b",bgSolid:"#18181b",border:"#3f3f46",shadow:"0 24px 48px -16px rgba(0, 0, 0, 0.75)",backdrop:"none",highlight:"none"}}}}},p={name:"glass",label:"Glassmorphism 2.0",description:"Frosted translucent panels over colour, with light edges and layered depth.",feel:{radius:{sm:"10px",md:"14px",lg:"24px",full:"9999px",control:"14px"},borderWidth:"1px",fontFamily:b,fontFamilyDisplay:b,fontFamilyMono:f,tintStrength:"14%",fontWeightStrong:"500",pressTransform:"scale(0.98)",hoverTransform:"none",duration:"200ms",easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"},modes:{light:{color:{bg:"#f3eee9",bgImage:"radial-gradient(at 15% 10%, #fdba74 0, transparent 45%), radial-gradient(at 85% 12%, #f9a8d4 0, transparent 40%), radial-gradient(at 65% 92%, #6ee7b7 0, transparent 45%), radial-gradient(at 8% 88%, #a5b4fc 0, transparent 40%)",bgSize:"auto",text:"#0f172a",onTint:"#0f172a",textMuted:"#475569",border:"rgba(255, 255, 255, 0.55)",accent:i("#4f46e5"),accentContrast:j("#ffffff"),accentBorder:"transparent",focusRing:i("#4f46e5"),...g,palette:[...m]},effect:{glow:k},surface:{raised:{bg:"rgba(255, 255, 255, 0.45)",bgSolid:"#f8fafc",border:"rgba(255, 255, 255, 0.75)",shadow:"0 8px 24px -8px rgba(15, 23, 42, 0.18)",backdrop:"none",highlight:"linear-gradient(180deg, rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0) 55%)"},inset:{bg:"rgba(255, 255, 255, 0.35)",bgSolid:"#f1f5f9",border:"rgba(255, 255, 255, 0.6)",shadow:"inset 0 1px 2px rgba(15, 23, 42, 0.1)",backdrop:"none",highlight:"none"},overlay:{bg:"rgba(255, 255, 255, 0.55)",bgSolid:"#ffffff",border:"rgba(255, 255, 255, 0.85)",shadow:"0 24px 48px -16px rgba(15, 23, 42, 0.3)",backdrop:"blur(20px) saturate(160%)",highlight:"linear-gradient(180deg, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0) 40%)"}}},dark:{color:{bg:"#0b1020",bgImage:"radial-gradient(at 18% 12%, #4338ca 0, transparent 45%), radial-gradient(at 85% 8%, #be185d 0, transparent 40%), radial-gradient(at 70% 92%, #0e7490 0, transparent 45%)",bgSize:"auto",text:"#e2e8f0",onTint:"#e2e8f0",textMuted:"#94a3b8",border:"rgba(255, 255, 255, 0.14)",accent:i("#818cf8"),accentContrast:j("#0b1020"),accentBorder:"transparent",focusRing:i("#a5b4fc"),...h,palette:[...n]},effect:{glow:k},surface:{raised:{bg:"rgba(255, 255, 255, 0.08)",bgSolid:"#1e2538",border:"rgba(255, 255, 255, 0.16)",shadow:"0 8px 24px -8px rgba(0, 0, 0, 0.5)",backdrop:"none",highlight:"linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0) 55%)"},inset:{bg:"rgba(0, 0, 0, 0.22)",bgSolid:"#141a2b",border:"rgba(255, 255, 255, 0.12)",shadow:"inset 0 1px 2px rgba(0, 0, 0, 0.35)",backdrop:"none",highlight:"none"},overlay:{bg:"rgba(20, 26, 45, 0.55)",bgSolid:"#1a2136",border:"rgba(255, 255, 255, 0.18)",shadow:"0 24px 48px -16px rgba(0, 0, 0, 0.6)",backdrop:"blur(20px) saturate(160%)",highlight:"linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0) 40%)"}}}}},q={name:"liquid-glass",label:"Liquid glass",description:"Thick, glossy glass with specular edges and springy, fluid motion.",feel:{radius:{sm:"12px",md:"18px",lg:"28px",full:"9999px",control:"9999px"},borderWidth:"1px",fontFamily:c,fontFamilyDisplay:c,fontFamilyMono:f,tintStrength:"14%",fontWeightStrong:"600",pressTransform:"scale(0.96)",hoverTransform:"scale(1.02)",duration:"280ms",easing:"cubic-bezier(0.34, 1.56, 0.64, 1)"},modes:{light:{color:{bg:"#dfe6ee",bgImage:"radial-gradient(at 12% 18%, #fde68a 0, transparent 40%), radial-gradient(at 88% 22%, #fca5a5 0, transparent 40%), radial-gradient(at 30% 90%, #a5b4fc 0, transparent 45%), radial-gradient(at 85% 85%, #67e8f9 0, transparent 40%)",bgSize:"auto",text:"#0b0f17",onTint:"#0b0f17",textMuted:"#4a5466",border:"rgba(255, 255, 255, 0.6)",accent:i("#0071e3"),accentContrast:j("#ffffff"),accentBorder:"transparent",focusRing:i("#0071e3"),...g,palette:[...m]},effect:{glow:k},surface:{raised:{bg:"rgba(255, 255, 255, 0.2)",bgSolid:"#f5f7fa",border:"rgba(255, 255, 255, 0.65)",shadow:"inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 6px 20px -6px rgba(0, 0, 0, 0.25)",backdrop:"none",highlight:"radial-gradient(120% 80% at 30% 0%, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0) 50%)"},inset:{bg:"rgba(255, 255, 255, 0.2)",bgSolid:"#eef2f6",border:"rgba(255, 255, 255, 0.45)",shadow:"inset 0 2px 6px rgba(0, 0, 0, 0.12)",backdrop:"none",highlight:"none"},overlay:{bg:"rgba(255, 255, 255, 0.32)",bgSolid:"#ffffff",border:"rgba(255, 255, 255, 0.75)",shadow:"inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 30px 60px -20px rgba(0, 0, 0, 0.35)",backdrop:"blur(24px) saturate(180%)",highlight:"radial-gradient(120% 70% at 30% 0%, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0) 50%)"}}},dark:{color:{bg:"#05070d",bgImage:"radial-gradient(at 15% 20%, #7c3aed 0, transparent 40%), radial-gradient(at 85% 30%, #db2777 0, transparent 40%), radial-gradient(at 50% 95%, #0891b2 0, transparent 45%)",bgSize:"auto",text:"#f8fafc",onTint:"#f8fafc",textMuted:"#a5b0c2",border:"rgba(255, 255, 255, 0.18)",accent:i("#0071e3"),accentContrast:j("#ffffff"),accentBorder:"transparent",focusRing:i("#64d2ff"),...h,palette:[...n]},effect:{glow:k},surface:{raised:{bg:"rgba(255, 255, 255, 0.07)",bgSolid:"#1c2230",border:"rgba(255, 255, 255, 0.22)",shadow:"inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 8px 24px -8px rgba(0, 0, 0, 0.6)",backdrop:"none",highlight:"radial-gradient(120% 80% at 30% 0%, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0) 50%)"},inset:{bg:"rgba(0, 0, 0, 0.25)",bgSolid:"#121722",border:"rgba(255, 255, 255, 0.12)",shadow:"inset 0 2px 6px rgba(0, 0, 0, 0.4)",backdrop:"none",highlight:"none"},overlay:{bg:"rgba(30, 36, 52, 0.42)",bgSolid:"#1a1f2c",border:"rgba(255, 255, 255, 0.22)",shadow:"inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 30px 60px -20px rgba(0, 0, 0, 0.7)",backdrop:"blur(24px) saturate(180%)",highlight:"radial-gradient(120% 70% at 30% 0%, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0) 50%)"}}}}},r="#eceff4",s="#c9ced8",t="#ffffff",u="#2a2d34",v="#1d1f24",w="#373b44",x={name:"neumorphism",label:"Neumorphism / Soft UI",description:"Soft extruded shapes carved from one material, pressed in and pushed out.",feel:{radius:{sm:"10px",md:"16px",lg:"24px",full:"9999px",control:"16px"},borderWidth:"1px",fontFamily:b,fontFamilyDisplay:b,fontFamilyMono:f,tintStrength:"10%",fontWeightStrong:"600",pressTransform:"none",hoverTransform:"none",duration:"180ms",easing:"ease"},modes:{light:{color:{bg:r,bgImage:"none",bgSize:"auto",text:"#1f2633",onTint:"#1f2633",textMuted:"#59647a",border:"transparent",accent:i("#4f5dff"),accentContrast:j("#ffffff"),accentBorder:"transparent",focusRing:i("#3b46d9"),...g,palette:[...m]},effect:{glow:k},surface:{raised:{bg:r,bgSolid:r,border:"transparent",shadow:`6px 6px 12px ${s}, -6px -6px 12px ${t}`,backdrop:"none",highlight:"none"},inset:{bg:r,bgSolid:r,border:"transparent",shadow:`inset 4px 4px 8px ${s}, inset -4px -4px 8px ${t}`,backdrop:"none",highlight:"none"},overlay:{bg:r,bgSolid:r,border:"transparent",shadow:`12px 12px 24px ${s}, -12px -12px 24px ${t}`,backdrop:"none",highlight:"none"}}},dark:{color:{bg:u,bgImage:"none",bgSize:"auto",text:"#e8ecf3",onTint:"#e8ecf3",textMuted:"#a7b0c0",border:"transparent",accent:i("#7c87ff"),accentContrast:j("#10122a"),accentBorder:"transparent",focusRing:i("#a5adff"),...h,palette:[...n]},effect:{glow:k},surface:{raised:{bg:u,bgSolid:u,border:"transparent",shadow:`6px 6px 12px ${v}, -6px -6px 12px ${w}`,backdrop:"none",highlight:"none"},inset:{bg:u,bgSolid:u,border:"transparent",shadow:`inset 4px 4px 8px ${v}, inset -4px -4px 8px ${w}`,backdrop:"none",highlight:"none"},overlay:{bg:u,bgSolid:u,border:"transparent",shadow:`12px 12px 24px ${v}, -12px -12px 24px ${w}`,backdrop:"none",highlight:"none"}}}}},y={name:"clay",label:"Claymorphism",description:"Puffy, rounded, toy-like shapes with a soft inner sheen and playful bounce.",feel:{radius:{sm:"14px",md:"22px",lg:"32px",full:"9999px",control:"22px"},borderWidth:"0px",fontFamily:d,fontFamilyDisplay:d,fontFamilyMono:f,tintStrength:"30%",fontWeightStrong:"700",pressTransform:"scale(0.96)",hoverTransform:"translateY(-2px)",duration:"220ms",easing:"cubic-bezier(0.34, 1.56, 0.64, 1)"},modes:{light:{color:{bg:"#f3eefc",bgImage:"none",bgSize:"auto",text:"#2e2450",onTint:"#2e2450",textMuted:"#6c6290",border:"transparent",accent:i("#7c3aed"),accentContrast:j("#ffffff"),accentBorder:"transparent",focusRing:i("#6d28d9"),...g,palette:[...m]},effect:{glow:k},surface:{raised:{bg:"color-mix(in oklab, var(--og-accent, #7c3aed) 9%, #ffffff)",bgSolid:"color-mix(in oklab, var(--og-accent, #7c3aed) 9%, #ffffff)",border:"transparent",shadow:"inset -6px -6px 12px rgba(124, 58, 237, 0.12), 0 12px 24px -8px rgba(76, 45, 150, 0.28)",backdrop:"none",highlight:"radial-gradient(80% 60% at 30% 12%, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0) 60%)"},inset:{bg:"#ece5fa",bgSolid:"#ece5fa",border:"transparent",shadow:"inset 4px 4px 10px rgba(76, 45, 150, 0.16)",backdrop:"none",highlight:"none"},overlay:{bg:"color-mix(in oklab, var(--og-accent, #7c3aed) 9%, #ffffff)",bgSolid:"color-mix(in oklab, var(--og-accent, #7c3aed) 9%, #ffffff)",border:"transparent",shadow:"inset -8px -8px 16px rgba(124, 58, 237, 0.12), 0 24px 48px -12px rgba(76, 45, 150, 0.35)",backdrop:"none",highlight:"radial-gradient(80% 50% at 30% 8%, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0) 60%)"}}},dark:{color:{bg:"#1e1a2e",bgImage:"none",bgSize:"auto",text:"#efeaff",onTint:"#efeaff",textMuted:"#aba3cb",border:"transparent",accent:i("#a78bfa"),accentContrast:j("#1b1033"),accentBorder:"transparent",focusRing:i("#c4b5fd"),...h,palette:[...n]},effect:{glow:k},surface:{raised:{bg:"color-mix(in oklab, var(--og-accent, #a78bfa) 14%, #29233d)",bgSolid:"color-mix(in oklab, var(--og-accent, #a78bfa) 14%, #29233d)",border:"transparent",shadow:"inset -6px -6px 12px rgba(0, 0, 0, 0.25), 0 12px 24px -8px rgba(0, 0, 0, 0.55)",backdrop:"none",highlight:"radial-gradient(80% 60% at 30% 12%, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0) 60%)"},inset:{bg:"#241f37",bgSolid:"#241f37",border:"transparent",shadow:"inset 4px 4px 10px rgba(0, 0, 0, 0.35)",backdrop:"none",highlight:"none"},overlay:{bg:"color-mix(in oklab, var(--og-accent, #a78bfa) 14%, #29233d)",bgSolid:"color-mix(in oklab, var(--og-accent, #a78bfa) 14%, #29233d)",border:"transparent",shadow:"inset -8px -8px 16px rgba(0, 0, 0, 0.25), 0 24px 48px -12px rgba(0, 0, 0, 0.6)",backdrop:"none",highlight:"radial-gradient(80% 50% at 30% 8%, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0) 60%)"}}}}},z={name:"brutal",label:"Neubrutalism",description:"Thick outlines, hard offset shadows, loud flat colour and zero apologies.",feel:{radius:{sm:"0px",md:"4px",lg:"6px",full:"9999px",control:"4px"},borderWidth:"2px",fontFamily:e,fontFamilyDisplay:e,fontFamilyMono:f,tintStrength:"100%",fontWeightStrong:"700",pressTransform:"translate(4px, 4px)",hoverTransform:"translate(-1px, -1px)",duration:"100ms",easing:"ease-out"},modes:{light:{color:{bg:"#fffbea",bgImage:"linear-gradient(rgba(10, 10, 10, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(10, 10, 10, 0.07) 1px, transparent 1px)",bgSize:"24px 24px",text:"#0a0a0a",onTint:"#0a0a0a",textMuted:"#3f3f46",border:"#0a0a0a",accent:i("#ffd23f"),accentContrast:j("#0a0a0a"),accentBorder:"#0a0a0a",focusRing:"#2563eb",...g,palette:["#ff90e8","#ffd23f","#90f1ac","#7ee0ff","#c4a7ff","#ff9f43"]},effect:{glow:k},surface:{raised:{bg:"#ffffff",bgSolid:"#ffffff",border:"#0a0a0a",shadow:"4px 4px 0 #0a0a0a",backdrop:"none",highlight:"none"},inset:{bg:"#ffffff",bgSolid:"#ffffff",border:"#0a0a0a",shadow:"0 0 0 transparent",backdrop:"none",highlight:"none"},overlay:{bg:"#ffffff",bgSolid:"#ffffff",border:"#0a0a0a",shadow:"8px 8px 0 #0a0a0a",backdrop:"none",highlight:"none"}}},dark:{color:{bg:"#18181b",bgImage:"linear-gradient(rgba(250, 250, 250, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(250, 250, 250, 0.06) 1px, transparent 1px)",bgSize:"24px 24px",text:"#fafafa",onTint:"#0a0a0a",textMuted:"#d4d4d8",border:"#fafafa",accent:i("#ffd23f"),accentContrast:j("#0a0a0a"),accentBorder:"#fafafa",focusRing:"#60a5fa",...h,palette:["#ff90e8","#ffd23f","#90f1ac","#7ee0ff","#c4a7ff","#ff9f43"]},effect:{glow:k},surface:{raised:{bg:"#27272a",bgSolid:"#27272a",border:"#fafafa",shadow:"4px 4px 0 #fafafa",backdrop:"none",highlight:"none"},inset:{bg:"#18181b",bgSolid:"#18181b",border:"#fafafa",shadow:"0 0 0 transparent",backdrop:"none",highlight:"none"},overlay:{bg:"#27272a",bgSolid:"#27272a",border:"#fafafa",shadow:"8px 8px 0 #fafafa",backdrop:"none",highlight:"none"}}}}},A={name:"aurora",label:"Aurora / mesh gradient",description:"Luminous mesh-gradient colour fields behind soft, tinted milky panels.",feel:{radius:{sm:"10px",md:"14px",lg:"22px",full:"9999px",control:"14px"},borderWidth:"1px",fontFamily:b,fontFamilyDisplay:b,fontFamilyMono:f,tintStrength:"14%",fontWeightStrong:"600",pressTransform:"scale(0.98)",hoverTransform:"none",duration:"200ms",easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"},modes:{light:{color:{bg:"#f7f5ff",bgImage:"radial-gradient(at 10% 10%, #c4b5fd 0, transparent 50%), radial-gradient(at 90% 20%, #93c5fd 0, transparent 45%), radial-gradient(at 50% 100%, #fbcfe8 0, transparent 55%)",bgSize:"auto",text:"#1e1b4b",onTint:"#1e1b4b",textMuted:"#55527a",border:"rgba(99, 102, 241, 0.18)",accent:i("#7c3aed"),accentContrast:j("#ffffff"),accentBorder:"transparent",focusRing:i("#6d28d9"),...g,palette:[...m]},effect:{glow:l("#7c3aed",30)},surface:{raised:{bg:"rgba(255, 255, 255, 0.7)",bgSolid:"#ffffff",border:"rgba(255, 255, 255, 0.9)",shadow:"0 10px 30px -12px rgba(76, 29, 149, 0.25)",backdrop:"none",highlight:"linear-gradient(135deg, rgba(196, 181, 253, 0.25), rgba(147, 197, 253, 0.15) 50%, rgba(251, 207, 232, 0.2))"},inset:{bg:"rgba(255, 255, 255, 0.55)",bgSolid:"#faf9ff",border:"rgba(124, 58, 237, 0.2)",shadow:"inset 0 1px 2px rgba(76, 29, 149, 0.08)",backdrop:"none",highlight:"none"},overlay:{bg:"rgba(255, 255, 255, 0.75)",bgSolid:"#ffffff",border:"rgba(255, 255, 255, 0.9)",shadow:"0 30px 60px -20px rgba(76, 29, 149, 0.35)",backdrop:"blur(16px)",highlight:"linear-gradient(135deg, rgba(196, 181, 253, 0.25), rgba(147, 197, 253, 0.15) 50%, rgba(251, 207, 232, 0.2))"}}},dark:{color:{bg:"#0c0a1f",bgImage:"radial-gradient(at 10% 10%, #5b21b6 0, transparent 50%), radial-gradient(at 90% 20%, #1d4ed8 0, transparent 45%), radial-gradient(at 50% 100%, #9d174d 0, transparent 55%)",bgSize:"auto",text:"#ede9fe",onTint:"#ede9fe",textMuted:"#a9a5cc",border:"rgba(167, 139, 250, 0.2)",accent:i("#a78bfa"),accentContrast:j("#1a1033"),accentBorder:"transparent",focusRing:i("#c4b5fd"),...h,palette:[...n]},effect:{glow:l("#a78bfa")},surface:{raised:{bg:"rgba(20, 16, 45, 0.6)",bgSolid:"#1b1738",border:"rgba(167, 139, 250, 0.22)",shadow:"0 10px 30px -12px rgba(0, 0, 0, 0.6)",backdrop:"none",highlight:"linear-gradient(135deg, rgba(139, 92, 246, 0.18), rgba(59, 130, 246, 0.1) 50%, rgba(236, 72, 153, 0.14))"},inset:{bg:"rgba(0, 0, 0, 0.25)",bgSolid:"#130f2b",border:"rgba(167, 139, 250, 0.18)",shadow:"inset 0 1px 2px rgba(0, 0, 0, 0.4)",backdrop:"none",highlight:"none"},overlay:{bg:"rgba(24, 20, 52, 0.7)",bgSolid:"#1b1738",border:"rgba(167, 139, 250, 0.24)",shadow:"0 30px 60px -20px rgba(0, 0, 0, 0.7)",backdrop:"blur(16px)",highlight:"linear-gradient(135deg, rgba(139, 92, 246, 0.18), rgba(59, 130, 246, 0.1) 50%, rgba(236, 72, 153, 0.14))"}}}}};a.s(["f",0,[o,p,q,x,y,z,A]],45317)}]);})()