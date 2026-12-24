// Calls every tool through a real MCP client over an in-memory transport.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createServer } from '../src/server.js';

const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
await createServer().connect(serverSide);
const client = new Client({ name: 'test', version: '0' });
await client.connect(clientSide);

const call = async (name, args = {}) => {
  const res = await client.callTool({ name, arguments: args });
  return { res, data: res.isError ? null : JSON.parse(res.content[0].text) };
};

test('reports the package version', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(client.getServerVersion().version, pkg.version);
});

test('lists the five tools', async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ['add_component', 'get_component', 'get_theme_tokens', 'list_components', 'list_themes']);
});

test('list_components and get_component', async () => {
  const { data: list } = await call('list_components');
  const tabs = list.find((c) => c.name === 'tabs');
  assert.equal(tabs.react, true);
  assert.equal(tabs.group, 'Navigation & data');

  const { data } = await call('get_component', { name: 'tabs' });
  assert.ok(data.classes.includes('og-tabs__tab'));
  assert.match(data.markup[0].html, /role="tablist"/);
  assert.doesNotMatch(data.markup[0].html, /\{id\}/);
  assert.ok(data.keyboard.some((k) => /Home\/End/.test(k)));
  assert.equal(data.css, undefined);

  const { data: menu } = await call('get_component', { name: 'menu' });
  assert.match(menu.note, /popover/);
  assert.equal(menu.install.react, 'npx @og-ui/cli add menu --react');

  const stat = list.find((c) => c.name === 'stat');
  assert.equal(stat.react, true);
  assert.equal(stat.group, 'Actions & display');
  const { data: cmd } = await call('get_component', { name: 'command' });
  assert.ok(cmd.classes.includes('og-command__item'));
  assert.equal(cmd.install.react, 'npx @og-ui/cli add command --react');

  const { res } = await call('get_component', { name: 'nope' });
  assert.equal(res.isError, true);
});

test('themes and tokens', async () => {
  const { data: themes } = await call('list_themes');
  assert.equal(themes.length, 7);
  const { data } = await call('get_theme_tokens', { name: 'glass', mode: 'dark' });
  assert.equal(data.dark['--og-color-bg'], 'var(--og-dark, #191d2e)');
  assert.equal(data.light, undefined);
});

test('add_component writes files like the CLI and stays inside the project', async () => {
  const cwd = mkdtempSync(join(tmpdir(), 'og-mcp-'));
  const { data } = await call('add_component', { names: ['dialog', 'menu'], react: true, theme: 'clay', cwd });
  for (const f of ['og-ui/theme.css', 'og-ui/themes/clay.css', 'og-ui/components/dialog.css', 'og-ui/components/popover.css', 'components/og/og-dialog.tsx', 'components/og/og-menu.tsx']) {
    assert.ok(existsSync(join(cwd, f)), f);
  }
  assert.ok(data.npmDependencies.includes('@og-ui/core'));
  assert.match(readFileSync(join(cwd, 'og-ui/index.css'), 'utf8'), /themes\/clay\.css/);
  const again = await call('add_component', { names: ['dialog'], cwd });
  assert.deepEqual(again.data.written, []);
});

test('serves the read-only tools over HTTP at /mcp', async () => {
  const { httpServer } = await import('../src/http.js');
  await new Promise((r) => httpServer.listen(0, r));
  const url = `http://127.0.0.1:${httpServer.address().port}/mcp`;
  const { StreamableHTTPClientTransport } = await import('@modelcontextprotocol/sdk/client/streamableHttp.js');
  const remote = new Client({ name: 'test', version: '0' });
  await remote.connect(new StreamableHTTPClientTransport(new URL(url)));
  const { tools } = await remote.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ['get_component', 'get_theme_tokens', 'list_components', 'list_themes']);
  await remote.close();
  httpServer.close();
});
