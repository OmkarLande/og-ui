# @og-ui/cli

The `ogui` CLI for [OG UI](https://ui.ogom.in): copy OG UI themes, component CSS, and optional React components directly into your project, shadcn-style.

## Usage

```bash
# 1. Initialize base styles and default theme (creates og-ui/index.css)
npx @og-ui/cli init

# Initialize directly with a specific theme
npx @og-ui/cli init --theme glass

# 2. Add component CSS
npx @og-ui/cli add button dialog alert

# Add components with React wrappers
npx @og-ui/cli add button dialog tabs --react

# Add every component
npx @og-ui/cli add --all

# 3. Add another theme
npx @og-ui/cli theme clay

# 4. List available components and themes
npx @og-ui/cli list
```

Then import `og-ui/index.css` once in your root layout or entry file, and switch themes with `data-og-theme="<name>"` on `<html>`:

```html
<html lang="en" data-og-theme="clay" data-og-mode="dark">
```

## Options

| Option | Description | Default |
|---|---|---|
| `--theme <name>` | Theme to install during `init` (`clean`, `glass`, `liquid-glass`, `neumorphism`, `clay`, `brutal`, `aurora`) | `clean` |
| `--react` | Copy React source components alongside CSS | `false` |
| `--all` | Add all components | `false` |
| `--dir <path>` | Target directory for CSS files | `og-ui` |
| `--react-dir <path>` | Target directory for React components | `components/og` |
| `--overwrite` | Overwrite files you have modified | `false` |

## shadcn CLI compatibility

Every component and theme is also published in shadcn's registry format at `https://ui.ogom.in/r`:

```bash
npx shadcn add https://ui.ogom.in/r/og-ui.json
npx shadcn add https://ui.ogom.in/r/button.json
npx shadcn add https://ui.ogom.in/r/theme-clay.json
```

## Documentation

- [Installation Guide](https://ui.ogom.in/docs/installation/)
- [Components](https://ui.ogom.in/docs/components/button/)

## Author

OmkarLande

## License

MIT © OmkarLande
