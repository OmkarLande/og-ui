import type { Metadata } from 'next';
import { AgentConnect } from '../../../../components/agent-connect';
import { CodeBlock } from '../../../../components/code-block';
import { DocsMotion } from '../../../../components/docs-motion';

export const metadata: Metadata = {
  alternates: { canonical: '/docs/cli/' },
  title: 'CLI & MCP Server',
  description:
    'Install OG UI components via CLI or connect Claude Code, Codex, Gemini CLI, Cursor, VS Code, and Windsurf via MCP.',
};

const cliInitCode = `npx @og-ui/cli init`;

const cliAddCode = `# Copy standalone CSS components
npx @og-ui/cli add button dialog

# Copy standalone React <Og*> modules (og-button.tsx, og-dialog.tsx)
npx @og-ui/cli add button dialog --react`;

const cliThemeCode = `npx @og-ui/cli theme glass`;

const shadcnCode = `npx shadcn@latest add https://ui.ogom.in/r/button.json
npx shadcn@latest add https://ui.ogom.in/r/button-react.json`;

export default function CliAndMcpPage() {
  return (
    <DocsMotion>
      <article className="d-article">
        <p className="d-eyebrow">Get started</p>
        <h1>CLI &amp; MCP Server</h1>
        <p className="d-lead">
          Scaffold OG UI tokens and individual component files with the CLI, or connect your AI coding assistant directly
          via the OG UI MCP server.
        </p>

        <h2 id="cli">CLI Commands</h2>
        <p>Initialize base tokens and theme CSS variables in your project:</p>
        <CodeBlock code={cliInitCode} lang="bash" />

        <p>Add individual CSS primitives or standalone React components into your codebase:</p>
        <CodeBlock code={cliAddCode} lang="bash" />

        <p>Install additional theme stylesheets (`glass`, `liquid-glass`, `neumorphism`, `clay`, `brutal`, `aurora`):</p>
        <CodeBlock code={cliThemeCode} lang="bash" />

        <p>Or pull any component from the shadcn-compatible registry:</p>
        <CodeBlock code={shadcnCode} lang="bash" />

        <h2 id="mcp-server">MCP Server &amp; Agent Integration</h2>
        <p>
          Connect Claude Code, Codex, Gemini CLI, Cursor, VS Code Copilot, or Windsurf to the local stdio{' '}
          <code translate="no">@og-ui/mcp</code> server. Your assistant gets direct access to component specs, live
          theme tokens, and the <code translate="no">SKILL.md</code> contract.
        </p>

        <AgentConnect />

        <p className="agent-foot">
          On Windows, agents spawning <code translate="no">npx</code> directly require <code translate="no">cmd /c</code>{' '}
          as shown in the Windows commands above. Reference files:{' '}
          <a className="d-link" href="/skills/og-ui/SKILL.md">
            SKILL.md
          </a>
          ,{' '}
          <a className="d-link" href="/llms.txt">
            llms.txt
          </a>
          , and{' '}
          <a className="d-link" href="/llms-full.txt">
            llms-full.txt
          </a>
          .
        </p>
      </article>
    </DocsMotion>
  );
}
