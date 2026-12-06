// How to connect OG UI's MCP server and agent skill to each coding agent. Rendered on the home page.
// The MCP server runs locally over stdio (npx -y @og-ui/mcp); SKILL.md is served at /skills/og-ui/SKILL.md.

const SKILL_URL = 'https://ui.ogom.in/skills/og-ui/SKILL.md';
const MCP = { command: 'npx', args: ['-y', '@og-ui/mcp'] };
const mcpJson = JSON.stringify({ mcpServers: { 'og-ui': MCP } }, null, 2);

/** Downloads SKILL.md into a skills folder (macOS, Linux, WSL or Git Bash). */
const skillTo = (dir: string) => `mkdir -p ${dir}/og-ui && curl -fsSL ${SKILL_URL} -o ${dir}/og-ui/SKILL.md`;

export interface AgentGuide {
  id: string;
  name: string;
  /** One command that adds the MCP server and the skill together, when the agent has a CLI. */
  all?: string;
  mcp: { label: string; code: string };
  skill: { label: string; code: string };
  /** A one-click install link (Cursor and VS Code deeplinks). */
  link?: { label: string; href: string };
  note?: string;
}

export const agents: AgentGuide[] = [
  {
    id: 'claude-code',
    name: 'Claude Code',
    all: `claude mcp add og-ui -- npx -y @og-ui/mcp && ${skillTo('~/.claude/skills')}`,
    mcp: { label: 'MCP server', code: 'claude mcp add og-ui -- npx -y @og-ui/mcp' },
    skill: { label: 'Skill (all projects)', code: skillTo('~/.claude/skills') },
  },
  {
    id: 'cursor',
    name: 'Cursor',
    link: {
      label: 'Add to Cursor',
      href: `cursor://anysphere.cursor-deeplink/mcp/install?name=og-ui&config=${btoa(JSON.stringify(MCP))}`,
    },
    mcp: { label: 'Or add to ~/.cursor/mcp.json', code: mcpJson },
    skill: { label: 'Project rule', code: 'mkdir -p .cursor/rules && curl -fsSL ' + SKILL_URL + ' -o .cursor/rules/og-ui.mdc' },
  },
  {
    id: 'vscode',
    name: 'VS Code · Copilot',
    link: {
      label: 'Add to VS Code',
      href: `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: 'og-ui', ...MCP }))}`,
    },
    mcp: { label: 'MCP server', code: `code --add-mcp '${JSON.stringify({ name: 'og-ui', ...MCP })}'` },
    skill: { label: 'Skill (this repo)', code: skillTo('.github/skills') },
  },
  {
    id: 'codex',
    name: 'Codex',
    all: `codex mcp add og-ui -- npx -y @og-ui/mcp && ${skillTo('~/.codex/skills')}`,
    mcp: { label: 'MCP server', code: 'codex mcp add og-ui -- npx -y @og-ui/mcp' },
    skill: { label: 'Skill (all projects)', code: skillTo('~/.codex/skills') },
  },
  {
    id: 'gemini',
    name: 'Gemini CLI',
    all: `gemini mcp add og-ui npx -y @og-ui/mcp && ${skillTo('~/.gemini/skills')}`,
    mcp: { label: 'MCP server', code: 'gemini mcp add og-ui npx -y @og-ui/mcp' },
    skill: { label: 'Skill (all projects)', code: skillTo('~/.gemini/skills') },
  },
  {
    id: 'other',
    name: 'Windsurf, Claude Desktop',
    mcp: {
      label: 'Paste into the MCP config (Windsurf: ~/.codeium/windsurf/mcp_config.json, Claude Desktop: Settings → Developer → Edit config)',
      code: mcpJson,
    },
    skill: { label: 'Any agent that reads AGENTS.md', code: `curl -fsSL ${SKILL_URL} >> AGENTS.md` },
  },
  {
    id: 'chat',
    name: 'ChatGPT, Gemini, Claude.ai',
    mcp: {
      label: 'Paste as your first message, or into Project instructions',
      code: 'Use the OG UI component library. Read https://ui.ogom.in/llms-full.txt and write markup with its og-* classes and data-og-theme.',
    },
    skill: { label: 'Claude.ai: Settings → Capabilities → Skills → upload this file', code: SKILL_URL },
    note: 'Chat apps only connect to MCP servers hosted on the web, and OG UI’s server runs on your machine, so give them the docs file instead.',
  },
];
