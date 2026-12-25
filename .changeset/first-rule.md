---
'@og-ui/core': patch
---

`og-ui.css` no longer carries a hidden byte-order mark before its first rule, so the page background applies on `:root` without `data-og-theme`.
