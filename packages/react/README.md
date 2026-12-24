# @og-ui/react

Thin, typed React 18 / 19 wrapper components over `@og-ui/core` CSS classes for [OG UI](https://ui.ogom.in). Zero runtime styling overhead.

## Install

```bash
npm install @og-ui/react @og-ui/core @og-ui/tokens
```

## Quick start

### Next.js (App Router)

```tsx
// app/layout.tsx
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { ThemeProvider } from '@og-ui/react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-og-theme="clean">
      <body>
        <ThemeProvider theme="clean">{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

### Vite / React SPA

```tsx
import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { ThemeProvider, Button, Card, useTheme, useToast } from '@og-ui/react';

function Example() {
  const { theme, setTheme } = useTheme();
  const toast = useToast();

  return (
    <Card
      title="Theme switcher"
      description={`Active theme: ${theme}`}
      footer={
        <>
          <Button variant="primary" onClick={() => toast('Saved', { variant: 'success' })}>
            Save
          </Button>
          <Button onClick={() => setTheme(theme === 'clay' ? 'glass' : 'clay')}>
            Toggle theme
          </Button>
        </>
      }
    >
      Switch themes without touching component code.
    </Card>
  );
}
```

## Exports

- **Theming & hooks:** `ThemeProvider`, `useTheme`, `useToast`
- **Actions & display:** `Button`, `Card`, `Badge`, `Avatar`, `AvatarGroup`, `Surface`, `Kbd`, `Status`, `Stat`, `Chip`, `CodeBlock`, `Toolbar`, `ToolbarSeparator`
- **Forms:** `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `RadioGroup`, `Switch`, `Slider`, `Swatches`, `CopyField`, `Dropzone`, `Range`, `NumberInput`, `Rating`, `RatingDisplay`, `Otp`
- **Overlays:** `Dialog`, `Popover`, `Menu`, `MenuItem`, `MenuHeading`, `MenuSeparator`, `Panel`, `Tooltip`, `Command`
- **Feedback:** `Alert`, `Progress`, `Ring`, `Skeleton`, `EmptyState`
- **Navigation & data:** `Tabs`, `Accordion`, `AccordionItem`, `Table`, `Pagination`, `Segmented`, `Breadcrumb`, `Stepper`, `Sidebar`, `SidebarGroup`, `SidebarItem`, `SidebarTrigger`, `Sparkline`
- **AI & chat:** `Prompt`, `MessageList`, `Message`, `Steps`, `Step`
- **Motion & layout:** `Marquee`, `Ticker`, `Spotlight`, `Beam`, `Bento`, `BentoItem`
- **Site & pages:** `Navbar`, `Footer`, `Section`, `Prose`, `TextLink`, `Timeline`, `Carousel`, `Frame`, `HoverList`, `LinkPreview`
- **Utilities:** `cx`, `pageList`, `useOgUI`

## Documentation

- [Installation & Framework Guides](https://ui.ogom.in/docs/installation/)
- [Components](https://ui.ogom.in/docs/components/button/)

## Author

OmkarLande

## License

MIT © OmkarLande
