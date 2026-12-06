---
"@og-ui/tokens": minor
"@og-ui/core": patch
---

Theme contract frozen at v1.0.0. `CONTRACT_VERSION` is exported and written to `themes.json` (`contractVersion`) and the `themes.css` header. `color.border` (unused, and `transparent` in clay and neumorphism) is renamed `color.divider`, a hairline every theme must keep visible, and `color.scrim` is new for the modal backdrop; both have defaults in `shared.ts`. Core reads `--og-color-divider` for table, accordion and menu separators and `--og-color-scrim` for `dialog::backdrop` instead of hard-coded mixes. Every token now has a doc comment; the reference is docs/theme-contract.md. A snapshot test fails if a theme stops emitting a variable.
