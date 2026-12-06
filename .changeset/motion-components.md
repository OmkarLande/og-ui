---
"@og-ui/core": minor
"@og-ui/react": minor
"@og-ui/cli": minor
---

Six new components and a button variant, all reading the theme contract and resting under `prefers-reduced-motion`: Marquee (pauses on hover, focus and a `data-og-pause` button), Number ticker (counts up once to the figure in the markup), Spotlight (a pointer light, mouse and pen only), Border beam, Bento grid and Kbd, plus `og-button--shine`. og-ui.js adds the spotlight, ticker and pause behaviours and exports `parseTicker`. React: `Marquee`, `Ticker`, `Kbd`, `Bento`, `BentoItem`, and `shine`, `spotlight` and `beam` props on `Button` and `Card`. The registry and the CLI ship the new items.
