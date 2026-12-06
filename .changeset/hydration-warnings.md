---
'@og-ui/react': patch
---

Fix hydration warnings in Next.js: Timeline, HoverList, Carousel and LinkPreview now carry suppressHydrationWarning, because og-ui.js adds data-og-*-ready attributes and progress variables to them after load.
