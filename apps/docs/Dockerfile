# OG UI docs: static site served by nginx.
# Build from the repo root:  docker build -f apps/docs/Dockerfile -t og-ui-docs .
# Run:                      docker run -p 8080:80 og-ui-docs
FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /repo
COPY . .
RUN pnpm install --frozen-lockfile \
 && pnpm build \
 && pnpm --filter @og-ui/docs build

FROM nginx:1.27-alpine
COPY apps/docs/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/docs/out /usr/share/nginx/html
EXPOSE 80
