# OG UI hosted MCP (https://ui.ogom.in/mcp). Build from the repo root:  docker build -f packages/mcp/Dockerfile -t og-ui-mcp .
FROM node:22-alpine
RUN corepack enable
WORKDIR /repo
COPY . .
RUN pnpm install --frozen-lockfile && pnpm build
ENV PORT=3000
EXPOSE 3000
USER node
CMD ["node", "packages/mcp/src/http.js"]
