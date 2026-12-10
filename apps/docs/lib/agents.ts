// How to connect OG UI's MCP server and agent skill to each agent. Rendered on the home page (#agents).
// The MCP server runs locally over stdio (npx -y @og-ui/mcp); SKILL.md is served at /skills/og-ui/SKILL.md.
// On native Windows, agents that spawn npx directly need it wrapped in `cmd /c` (npx is a .cmd file there).

const SKILL_URL = 'https://ui.ogom.in/skills/og-ui/SKILL.md';
const REMOTE_URL = 'https://ui.ogom.in/mcp';
const MCP = { command: 'npx', args: ['-y', '@og-ui/mcp'] };
const mcpJson = JSON.stringify({ mcpServers: { 'og-ui': MCP } });
const mcpJsonWin = JSON.stringify({ mcpServers: { 'og-ui': { command: 'cmd', args: ['/c', 'npx', '-y', '@og-ui/mcp'] } } });
const PROMPT =
  'Use the OG UI component library (https://ui.ogom.in). Read https://ui.ogom.in/llms-full.txt first, then write markup with its og-* classes, set the theme with data-og-theme on <html>, and style custom parts only through --og-* variables.';

/** Downloads SKILL.md into <dir>/og-ui. `dir` is a POSIX path (~ allowed) or a PowerShell path ($HOME allowed). */
const skillSh = (dir: string) => `mkdir -p ${dir}/og-ui && curl -fsSL ${SKILL_URL} -o ${dir}/og-ui/SKILL.md`;
const skillPs = (dir: string) =>
  `New-Item -ItemType Directory -Force "${dir}\\og-ui" | Out-Null; Invoke-WebRequest ${SKILL_URL} -OutFile "${dir}\\og-ui\\SKILL.md"`;

export interface Command {
  /** Short name for the in-place switch (Both, MCP only, Skill…). */
  tab?: string;
  label: string;
  /** macOS, Linux, WSL or Git Bash. */
  code: string;
  /** Windows PowerShell, when it differs. */
  windows?: string;
}

export interface AgentGuide {
  id: string;
  name: string;
  /** File in /assets/icons/. */
  icon: string;
  /** A black one-colour mark (OpenAI, Windsurf): drawn white on the dark page. */
  ink?: boolean;
  intro: string;
  link?: { label: string; href: string };
  commands: Command[];
}

/** CLI agents: one command for MCP + skill, then each part alone. */
function cliAgent(id: string, name: string, icon: string, mcpAdd: string, hostedAdd: string, skillDir: string, skillDirWin: string): AgentGuide {
  const mcp = `${mcpAdd} npx -y @og-ui/mcp`;
  const mcpWin = `${mcpAdd} cmd /c npx -y @og-ui/mcp`;
  return {
    id,
    name,
    icon,
    intro: `Run once in a terminal. ${name} then has the OG UI tools in every project and loads the skill when you build UI.`,
    commands: [
      { tab: 'Both', label: 'MCP server and skill, in one command', code: `${mcp} && ${skillSh(skillDir)}`, windows: `${mcpWin}; ${skillPs(skillDirWin)}` },
      { tab: 'MCP only', label: 'MCP server only', code: mcp, windows: mcpWin },
      { tab: 'Hosted', label: 'Hosted MCP, nothing to install (read-only)', code: hostedAdd },
      { tab: 'Skill only', label: 'Skill only', code: skillSh(skillDir), windows: skillPs(skillDirWin) },
    ],
  };
}

export const agents: AgentGuide[] = [
  cliAgent('claude-code', 'Claude Code', 'claude-code.svg', 'claude mcp add -s user og-ui --', `claude mcp add --transport http -s user og-ui ${REMOTE_URL}`, '~/.claude/skills', '$HOME\\.claude\\skills'),
  { ...cliAgent('codex', 'Codex', 'openai.svg', 'codex mcp add og-ui --', `codex mcp add og-ui --url ${REMOTE_URL}`, '~/.codex/skills', '$HOME\\.codex\\skills'), ink: true },
  cliAgent('gemini-cli', 'Gemini CLI', 'gemini.svg', 'gemini mcp add -s user og-ui', `gemini mcp add -s user --transport http og-ui ${REMOTE_URL}`, '~/.gemini/skills', '$HOME\\.gemini\\skills'),
  {
    id: 'cursor',
    name: 'Cursor',
    icon: 'cursor.svg',
    ink: true,
    intro: 'Click the button to add the MCP server, then add the skill as a project rule from your project folder.',
    link: {
      label: 'Add to Cursor',
      href: `cursor://anysphere.cursor-deeplink/mcp/install?name=og-ui&config=${btoa(JSON.stringify(MCP))}`,
    },
    commands: [
      { tab: 'MCP config', label: 'Or paste into ~/.cursor/mcp.json', code: mcpJson, windows: mcpJsonWin },
      { tab: 'Hosted', label: 'Hosted MCP in ~/.cursor/mcp.json, nothing to install (read-only)', code: JSON.stringify({ mcpServers: { 'og-ui': { url: REMOTE_URL } } }) },
      {
        tab: 'Skill',
        label: 'Skill as a project rule',
        code: `mkdir -p .cursor/rules && curl -fsSL ${SKILL_URL} -o .cursor/rules/og-ui.mdc`,
        windows: `New-Item -ItemType Directory -Force .cursor\\rules | Out-Null; Invoke-WebRequest ${SKILL_URL} -OutFile .cursor\\rules\\og-ui.mdc`,
      },
    ],
  },
  {
    id: 'vscode',
    name: 'VS Code · Copilot',
    icon: 'visual-studio-code.svg',
    intro: 'Click the button (or run the command) to add the MCP server, then add the skill to your repository for Copilot agent mode.',
    link: {
      label: 'Add to VS Code',
      href: `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: 'og-ui', ...MCP }))}`,
    },
    commands: [
      {
        tab: 'MCP command',
        label: 'MCP server',
        code: `code --add-mcp '${JSON.stringify({ name: 'og-ui', ...MCP })}'`,
        windows: `code --add-mcp '${JSON.stringify({ name: 'og-ui', ...MCP }).replace(/"/g, '\\"')}'`,
      },
      {
        tab: 'Hosted',
        label: 'Hosted MCP, nothing to install (read-only)',
        code: `code --add-mcp '${JSON.stringify({ name: 'og-ui', type: 'http', url: REMOTE_URL })}'`,
        windows: `code --add-mcp '${JSON.stringify({ name: 'og-ui', type: 'http', url: REMOTE_URL }).replace(/"/g, '\\"')}'`,
      },
      { tab: 'Skill', label: 'Skill (from your repository root)', code: skillSh('.github/skills'), windows: skillPs('.github\\skills') },
    ],
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    icon: 'windsurf.svg',
    ink: true,
    intro: 'Open Windsurf Settings → Cascade → MCP servers → View raw config, paste this in, and refresh.',
    commands: [
      { tab: 'MCP config', label: '~/.codeium/windsurf/mcp_config.json', code: mcpJson, windows: mcpJsonWin },
      { tab: 'Hosted', label: 'Hosted MCP in the same file, nothing to install (read-only)', code: JSON.stringify({ mcpServers: { 'og-ui': { serverUrl: REMOTE_URL } } }) },
      { tab: 'Skill', label: 'Skill as a workspace rule', code: `mkdir -p .windsurf/rules && curl -fsSL ${SKILL_URL} -o .windsurf/rules/og-ui.md`, windows: `New-Item -ItemType Directory -Force .windsurf\\rules | Out-Null; Invoke-WebRequest ${SKILL_URL} -OutFile .windsurf\\rules\\og-ui.md` },
    ],
  },
  {
    id: 'claude-desktop',
    name: 'Claude Desktop',
    icon: 'claude.svg',
    intro: 'Easiest: open Settings → Connectors → Add custom connector and paste the URL below. Works in Claude on the web too. Or run it locally from Settings → Developer → Edit config.',
    commands: [
      { label: 'Connector URL', code: REMOTE_URL },
      { label: 'Or claude_desktop_config.json (runs locally)', code: mcpJson, windows: mcpJsonWin },
    ],
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    icon: 'openai.svg',
    ink: true,
    intro:
      'In Settings → Connectors (developer mode), add a custom connector with the URL below. Or give it the docs instead: in a Project, open Instructions and paste the prompt.',
    commands: [
      { label: 'Connector URL', code: REMOTE_URL },
      { label: 'Project instructions', code: PROMPT },
    ],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    icon: 'gemini.svg',
    intro: 'The Gemini app can’t run local MCP servers. Make a Gem: paste this into its instructions and add SKILL.md as a knowledge file.',
    commands: [
      { label: 'Gem instructions', code: PROMPT },
      { label: 'Knowledge file (download, then upload to the Gem)', code: SKILL_URL },
    ],
  },
  {
    id: 'claude-ai',
    name: 'Claude.ai',
    icon: 'claude.svg',
    intro:
      'In a Project, paste this into the project instructions. Or add the skill: download SKILL.md into a folder named og-ui, zip the folder, and upload it in Settings → Capabilities → Skills.',
    commands: [
      { label: 'Project instructions', code: PROMPT },
      { label: 'Skill file', code: SKILL_URL },
    ],
  },
];
