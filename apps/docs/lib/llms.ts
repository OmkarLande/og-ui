// /llms.txt (an index, llmstxt.org format) and /llms-full.txt (everything in one file).
import { themes } from '@og-ui/tokens';
import { components, groups, withIds } from './components';
import { contract, installation, theming } from './guides';

const SITE = 'https://ui.ogom.in';

const intro = `# OG UI

> Open-source UI components as CSS classes (plus a 3 KB behaviour script and optional React wrappers) that read one theme contract, so the same markup renders in ${themes.length} design themes: ${themes.map((t) => t.name).join(', ')}. Set data-og-theme / data-og-mode on <html> (or any element). Components only read --og-* CSS variables.

Rules for writing OG UI markup:
- Use the og-* classes exactly as documented; don't add your own colours or shadows, read --og-* variables instead.
- Call initOgUI() once (from @og-ui/core/og-ui.js) for menus, tabs, sliders, dialogs' data-og-open/close and toasts.
- Dialogs are <dialog>, popovers use the popover attribute, accordions are <details>, form controls are native inputs.
- Give icon buttons an aria-label; give every input a visible label.`;

export function llmsIndex() {
  return `${intro}

## Docs

- [Installation](${SITE}/docs/installation/): CLI (npx @og-ui/cli), shadcn CLI, npm, React and Next.js
- [Theming](${SITE}/docs/theming/): the theme contract, every token, writing your own theme
- [Theme contract v1.0](${SITE}/docs/theming/contract/): every --og-* token with its purpose and an example, the 1.x stability promise, how to write a theme
- [Full docs in one file](${SITE}/llms-full.txt): every component's markup, React usage and keyboard notes

${groups
  .map(
    (g) =>
      `## ${g}\n\n${components
        .filter((c) => c.group === g)
        .map((c) => `- [${c.title}](${SITE}/docs/components/${c.slug}/): ${c.summary}`)
        .join('\n')}`,
  )
  .join('\n\n')}

## Optional

- [Registry index](${SITE}/r/index.json): shadcn-compatible items; install one with npx shadcn add ${SITE}/r/<name>.json
- MCP server: run \`npx -y @og-ui/mcp\` (tools: list_components, get_component, list_themes, get_theme_tokens, add_component)
`;
}

export function llmsFull() {
  const docs = components
    .map(
      (c) => `## ${c.title}

${c.summary}

Install: npx @og-ui/cli add ${c.install?.split(' ')[0] ?? c.slug}

${c.variants.map((v) => `### ${v.label}\n\n\`\`\`tsx\n${v.react}\n\`\`\`\n\n\`\`\`html\n${withIds(v.html, c.slug)}\n\`\`\``).join('\n\n')}

### React

\`\`\`tsx
${c.react}
\`\`\`

### Keyboard and screen readers

${[...c.keyboard, ...(c.notes ?? [])].map((k) => `- ${k}`).join('\n')}`,
    )
    .join('\n\n');
  return `${intro}

# Installation
${installation}
# Theming
${theming}
# Theme contract
${contract}
# Components

${docs}
`;
}
