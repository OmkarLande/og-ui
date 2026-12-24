---
'@og-ui/core': patch
'@og-ui/react': patch
---

Bug fixes.

- The built `@og-ui/react` starts with `"use client"` again, so Next.js server components can import it.
- `OgCommand` calls `onSelect` once on Enter, moves one option per arrow key and finds items by `keywords`.
- `OgDropzone` calls `onFiles` once per drop.
- `OgCopyField` unmasks the value when it is revealed.
- Copy buttons also copy on pages without HTTPS, and are not marked copied when nothing was copied.
- `.og-bento` picks its columns from its own width, so it no longer keeps four in a narrow container.
