#!/usr/bin/env node
// stdio entry: `npx @og-ui/mcp`. Add it to an MCP client, e.g. claude mcp add og-ui -- npx -y @og-ui/mcp
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createServer } from './server.js';

await createServer().connect(new StdioServerTransport());
