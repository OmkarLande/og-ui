---
"@og-ui/core": patch
"@og-ui/cli": patch
---

`@og-ui/core/og-ui.js` ships TypeScript types, so Vue, Angular, Svelte and other TypeScript projects can import `initOgUI` and `ogToast` without a declaration file. The CLI's React files no longer copy their own `og-ui.d.ts`.
