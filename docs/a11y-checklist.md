# Accessibility checklist

What the automated tests cover, and what still needs a person with a screen reader.

## Automated

- `pnpm --filter @og-ui/tokens contrast`: WCAG 2.2 AA contrast for every theme and mode (text, muted
  text, accent, focus ring, surfaces, danger, badges, avatars).
- `apps/playground/tests/axe.spec.js`: axe on the playground in 7 themes × light/dark, failing on
  serious or critical violations.
- `apps/playground/tests/keyboard.spec.js`: WAI-ARIA Authoring Practices keyboard behaviour for
  dialog, drawer, menu, popover, tabs, accordion, tooltip, switch, checkbox, radio, slider, select,
  toast and pagination, including focus return after closing a dialog, drawer, menu or popover.

Run everything with `pnpm test`. The tests run in Chromium only.

## Manual checks (NVDA + Firefox/Chrome on Windows, VoiceOver + Safari on macOS and iOS)

Do these before each release. Note the screen reader and browser versions you used.

### Dialog and drawer
- [ ] Opening announces the role ("dialog"), the title (`aria-labelledby`) and, if present, the description.
- [ ] Focus lands on the first focusable control (the close button). For destructive dialogs, check
      whether `autofocus` on the safe action (Cancel) reads better, and document it.
- [ ] VoiceOver: the virtual cursor cannot leave the dialog while it is open (inert background).
- [ ] After Esc or Close, focus is back on the trigger and is announced.
- [ ] Safari: focus return after `close()` (tested only in Chromium).

### Menu
- [ ] The trigger announces "menu button" or "has popup menu", and expanded/collapsed (comes from
      `popovertarget`, which browsers map to `aria-expanded`; confirm in Safari and Firefox).
- [ ] Opening announces "menu" with its `aria-label`, then the first item with its position ("1 of 4").
- [ ] The `<hr>` separator is not counted as an item.
- [ ] Not built: type-ahead (typing a letter jumps to the matching item) and ArrowDown on the trigger
      to open. Both are optional in APG; add them if users ask.

### Popover
- [ ] Non-modal: the screen reader can read the content after opening. Confirm the reading order
      (top-layer content can be announced away from its trigger).

### Tabs
- [ ] Announces "tab, selected, 1 of 3" and the tablist label.
- [ ] Switching tabs with arrows (automatic activation) announces the new tab; check that it isn't
      too chatty when panels are long.
- [ ] Tab from the tablist reaches the panel, which is announced by its tab name.

### Accordion (native `<details>`)
- [ ] Announces expanded/collapsed. NVDA in browse mode: Enter toggles.
- [ ] The `name` group (only one open at a time) is not announced; confirm that closing the other
      section isn't confusing.

### Tooltip
- [ ] The trigger's `aria-label` matches the tooltip text. The tooltip itself is decorative (CSS
      `::after`) and must not be read twice.
- [ ] WCAG 1.4.13 hoverable: moving the pointer from the trigger onto the tooltip may hide it (the
      gap between them is not hoverable). Needs a pointer check; not covered by keyboard tests.
- [ ] Touch (iOS): tooltips don't show; check that the label alone is enough.

### Switch, checkbox, radio, slider, select (native)
- [ ] Switch announces "switch, on/off" (not "checkbox") in NVDA and VoiceOver.
- [ ] The indeterminate checkbox announces "mixed" or "partially checked".
- [ ] The radio group announces its legend ("Billing") on entry.
- [ ] Slider: the value is read as a number. Add `aria-valuetext` where the number needs a unit
      ("62 percent"), and document this in `_slider.scss` if needed.
- [ ] Select: the label "Plan" is announced, and the native picker works on iOS and Android.

### Toast
- [ ] Success toasts are announced politely and don't interrupt; error toasts (`role="alert"`) interrupt.
- [ ] The first toast after page load is announced. The live region is now created in `initOgUI()`;
      if an app calls `ogToast()` without `initOgUI()`, the first toast may be missed.
- [ ] WCAG 2.2.1 Timing: toasts close after 4 s. Keyboard and screen-reader users can't reach the
      Dismiss button before then. Use `duration: 0` for anything that matters, or offer another way
      to find the message.
- [ ] The region is an `<ol>`, so NVDA may say "list, 1 item". Decide whether that's acceptable.

### Pagination
- [ ] The nav landmark "Pagination" is listed in the landmarks menu.
- [ ] The current page announces "current page".
- [ ] The disabled Previous link announces as dimmed or unavailable and does nothing on Enter.
- [ ] The gap "…" reads sensibly ("horizontal ellipsis"); consider `aria-hidden="true"` if it's noisy.

### Across themes
- [ ] Windows High Contrast / `forced-colors: active`: focus rings, switch and checkbox states, and
      the selected tab are still visible. Not covered by axe or the contrast script.
- [ ] 200% zoom and 320 px width: no clipped controls (WCAG 1.4.10 Reflow).
- [ ] Glass themes with the "Photo" backdrop: text over the image (contrast was checked against
      `bgSolid` and the page colour, not the photo).
