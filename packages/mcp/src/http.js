#!/usr/bin/env node
// Remote entry: serves the MCP over Streamable HTTP at /mcp (https://ui.ogom.in/mcp). Stateless.
// add_component is stdio-only (a hosted server has no project folder to write to).
import { createServer as createHttpServer } from 'node:http';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { createServer } from './server.js';

const rpcError = (res, status, code, message) => {
  res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify({ jsonrpc: '2.0', error: { code, message }, id: null }));
};

export const httpServer = createHttpServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://x');
  res.setHeader('access-control-allow-origin', '*');
  res.setHeader('access-control-allow-headers', 'content-type, mcp-protocol-version, mcp-session-id, accept');
  res.setHeader('access-control-allow-methods', 'POST, OPTIONS');
  if (pathname === '/health') return void res.writeHead(200).end('ok');
  if (pathname.replace(/\/$/, '') !== '/mcp') return void res.writeHead(404).end('Not found');
  if (req.method === 'OPTIONS') return void res.writeHead(204).end();
  if (req.method !== 'POST') return void rpcError(res, 405, -32000, 'Method not allowed: use POST.');

  let body;
  try {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return void rpcError(res, 400, -32700, 'Parse error');
  }
  const server = createServer({ remote: true });
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on('close', () => { transport.close(); server.close(); });
  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, body);
  } catch (e) {
    if (!res.headersSent) rpcError(res, 500, -32603, 'Internal error');
  }
});

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const port = Number(process.env.PORT) || 3000;
  httpServer.listen(port, () => console.log(`og-ui mcp listening on :${port}/mcp`));
}
