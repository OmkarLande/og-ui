# @og-ui/mcp

MCP (Model Context Protocol) server for [OG UI](https://ui.ogom.in). Lets AI coding agents discover components, inspect markup and accessibility notes, read theme tokens, and install components directly into a project.

## Setup

One-click and one-command installs for every agent (with the OG UI skill too) are at [ui.ogom.in/#connect](https://ui.ogom.in/#connect).

### Hosted (no install)

Add `https://ui.ogom.in/mcp` as a custom connector in Claude (Settings → Connectors) or ChatGPT, or:

```bash
claude mcp add --transport http og-ui https://ui.ogom.in/mcp
```

The hosted server is read-only (`list_components`, `get_component`, `list_themes`, `get_theme_tokens`). `add_component` needs a project folder, so it is stdio-only.

### Claude Code (local)

```bash
claude mcp add og-ui -- npx -y @og-ui/mcp
```

### Codex

```bash
codex mcp add og-ui -- npx -y @og-ui/mcp
```

### Gemini CLI

```bash
gemini mcp add og-ui npx -y @og-ui/mcp
```

### VS Code (Copilot)

```bash
code --add-mcp '{"name":"og-ui","command":"npx","args":["-y","@og-ui/mcp"]}'
```

### Generic MCP client configuration

```json
{
  "mcpServers": {
    "og-ui": {
      "command": "npx",
      "args": ["-y", "@og-ui/mcp"]
    }
  }
}
```

## Tools

| Tool | Description |
|---|---|
| `list_components` | Lists every OG UI component with its group, summary, and React availability |
| `get_component` | Returns markup examples, CSS classes, React usage, keyboard/screen-reader notes, and install commands |
| `list_themes` | Lists all 7 built-in themes (`clean`, `glass`, `liquid-glass`, `neumorphism`, `clay`, `brutal`, `aurora`) |
| `get_theme_tokens` | Returns the `--og-*` CSS variables for a theme in `light`, `dark`, or `both` modes |
| `add_component` | Installs component CSS (and optional React files) plus themes into a project, updating `og-ui/index.css` |

## Agent documentation

Machine-readable docs are also hosted at:

- [https://ui.ogom.in/llms.txt](https://ui.ogom.in/llms.txt)
- [https://ui.ogom.in/llms-full.txt](https://ui.ogom.in/llms-full.txt)

## Author

OmkarLande

## License

MIT © OmkarLande
