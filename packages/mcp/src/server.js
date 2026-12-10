// OG UI MCP server: lets coding agents look up components and themes and add them to a project.
// Reads the same registry as the `ogui` CLI (bundled in @og-ui/cli).
import { createRequire } from 'node:module';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { createInstaller, loadItem, readIndex } from '@og-ui/cli/lib/registry.js';

const json = (value) => ({ content: [{ type: 'text', text: JSON.stringify(value, null, 2) }] });
const fail = (message) => ({ content: [{ type: 'text', text: message }], isError: true });
const read = { readOnlyHint: true, openWorldHint: false };

const isComponent = (i) => i.type === 'registry:component' && !i.name.endsWith('-react');
const isTheme = (i) => i.name.startsWith('theme-') && !i.name.endsWith('-react');

/** An alias item (menu) has no files of its own: follow it to the component that styles it. */
function resolveComponent(name) {
  const item = loadItem(name);
  if (!item || !isComponent(item)) return null;
  if (item.files.length === 0 && item.registryDependencies?.length === 1) {
    const target = item.registryDependencies[0].split('/').pop().replace(/\.json$/, '');
    return { item: loadItem(target), aliasOf: target };
  }
  return { item };
}

export function createServer({ remote = false } = {}) {
  const { version } = createRequire(import.meta.url)('../package.json');
  const server = new McpServer({
    name: 'og-ui',
    title: 'OG UI',
    version,
    websiteUrl: 'https://ui.ogom.in',
    // Clients (Claude included) show these as the server's icon.
    icons: [
      { src: 'https://ui.ogom.in/icon-512.png', mimeType: 'image/png', sizes: ['512x512'] },
      { src: 'https://ui.ogom.in/favicon.svg', mimeType: 'image/svg+xml', sizes: ['any'] },
    ],
  });

  server.registerTool(
    'list_components',
    {
      title: 'List OG UI components',
      description: 'Every OG UI component with its group, a one-line summary and whether a React version exists.',
      annotations: read,
    },
    async () => {
      const all = readIndex();
      const react = new Set(all.filter((i) => i.name.endsWith('-react')).map((i) => i.name.slice(0, -6)));
      return json(
        all.filter(isComponent).map((i) => ({
          name: i.name,
          title: i.title,
          group: i.meta?.group ?? null,
          summary: i.description,
          react: react.has(i.name),
        })),
      );
    },
  );

  server.registerTool(
    'get_component',
    {
      title: 'Get an OG UI component',
      description:
        'Markup examples (HTML using og-* classes), every class the component defines, React usage, keyboard and screen-reader notes, and install commands. Use the markup as written; style only through --og-* variables.',
      inputSchema: {
        name: z.string().describe('Component name from list_components, e.g. "dialog"'),
        includeCss: z.boolean().optional().describe('Also return the compiled CSS (large; usually not needed)'),
      },
      annotations: read,
    },
    async ({ name, includeCss }) => {
      const found = resolveComponent(name);
      if (!found?.item) return fail(`No component "${name}". Call list_components for the names.`);
      const { item, aliasOf } = found;
      const reactItem = loadItem(`${name}-react`) ?? loadItem(`${item.name}-react`);
      return json({
        name,
        ...(aliasOf && { note: `${name} is styled by ${aliasOf}; its markup is in the examples below.` }),
        title: item.title,
        group: item.meta?.group,
        summary: item.description,
        classes: item.meta?.classes ?? [],
        markup: item.meta?.markup ?? [],
        react: item.meta?.react ?? null,
        keyboard: item.meta?.keyboard ?? [],
        notes: item.meta?.notes ?? [],
        setup: 'Load og-ui/index.css (or @og-ui/tokens/themes.css + @og-ui/core/og-ui.css) and call initOgUI() once from @og-ui/core/og-ui.js.',
        install: {
          cli: `npx @og-ui/cli add ${name}`,
          react: reactItem ? `npx @og-ui/cli add ${name} --react` : null,
          shadcn: `npx shadcn add https://ui.ogom.in/r/${name}.json`,
        },
        ...(includeCss && { css: item.files.map((f) => f.content).join('\n') }),
      });
    },
  );

  server.registerTool(
    'list_themes',
    {
      title: 'List OG UI themes',
      description: 'The built-in themes. Switch with data-og-theme="<name>" and data-og-mode="light|dark" on <html> or any element.',
      annotations: read,
    },
    async () =>
      json(
        readIndex()
          .filter(isTheme)
          .map((i) => ({ name: i.name.slice(6), label: i.title, description: i.description })),
      ),
  );

  server.registerTool(
    'get_theme_tokens',
    {
      title: 'Get a theme’s tokens',
      description:
        'The --og-* CSS variables a theme sets, with values. Use these variables (never raw colours) when writing your own CSS next to OG UI components.',
      inputSchema: {
        name: z.string().describe('Theme name from list_themes, e.g. "glass"'),
        mode: z.enum(['light', 'dark', 'both']).optional().describe('Default both'),
      },
      annotations: read,
    },
    async ({ name, mode = 'both' }) => {
      const item = loadItem(`theme-${name}`);
      if (!item?.meta?.tokens) return fail(`No theme "${name}". Call list_themes for the names.`);
      const { tokens } = item.meta;
      return json({ theme: name, ...(mode === 'both' ? tokens : { [mode]: tokens[mode] }) });
    },
  );

  if (!remote) server.registerTool(
    'add_component',
    {
      title: 'Add OG UI components to a project',
      description:
        'Writes component CSS (and React source with react: true) into the project like `npx @og-ui/cli add`, installing the base theme first if needed, and updates og-ui/index.css. Files the user changed are kept unless overwrite is true.',
      inputSchema: {
        names: z.array(z.string()).min(1).describe('Component names, e.g. ["button", "dialog"]'),
        react: z.boolean().optional().describe('Also copy the React components'),
        theme: z.string().optional().describe('Also add this theme, e.g. "glass"'),
        cwd: z.string().optional().describe('Project root; defaults to the server’s working directory'),
        overwrite: z.boolean().optional(),
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    },
    async ({ names, react, theme, cwd, overwrite }) => {
      const log = [];
      let installer;
      try {
        installer = createInstaller({ cwd, overwrite: !!overwrite, log: (l) => log.push(l.trim()) });
        const missing = [];
        for (const name of names) {
          const item = react && loadItem(`${name}-react`) ? `${name}-react` : name;
          if (!installer.install(item)) missing.push(name);
        }
        if (theme && !installer.install(`theme-${theme}`)) missing.push(`theme ${theme}`);
        installer.writeIndex();
        return json({
          written: installer.written,
          keptBecauseChanged: installer.kept,
          missing,
          npmDependencies: [...installer.npmDeps],
          next: 'Import og-ui/index.css once in the app' + (theme ? ` and set data-og-theme="${theme}" on <html>` : '') + '.',
        });
      } catch (e) {
        return fail(String(e?.message ?? e));
      }
    },
  );

  return server;
}
