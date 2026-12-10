# Releasing OG UI

Versions and changelogs come from [Changesets](https://github.com/changesets/changesets). Veronica
runs the pipeline in `veronica.yml` on every push to `master`:

```
Checkout → Install → Check → Build → Deploy + Health → Stage publish
                     tests     docs image  ui.ogom.in     npm stage publish (unpublished versions only)
```

Nothing reaches npm without you: the pipeline only **stages** new versions with a token that can't
publish, and each one goes live when you approve it on npmjs.com with 2FA.

## Day to day

1. With every change to a published package, add a changeset and commit it with the change:

   ```bash
   pnpm changeset          # pick packages, patch/minor/major, one line for the changelog
   ```

2. When you want a release, turn the changesets into versions and changelogs:

   ```bash
   pnpm version-packages   # bumps versions, writes CHANGELOG.md files, updates the lockfile
   git add -A && git commit -m "Version packages" && git push
   ```

3. Veronica runs the checks, deploys the docs and stages every `@og-ui/*` version that isn't on npm
   yet. The build log ends with the staged versions.

4. Approve each staged version on npmjs.com (signed in, with 2FA), or from a terminal:

   ```bash
   npm stage list
   npm stage approve <stage-id>     # asks for your 2FA code
   npm stage reject <stage-id>      # throw a bad one away
   npm stage download <stage-id>    # inspect the tarball first
   ```

5. Tag the release once it's approved:

   ```bash
   pnpm changeset git-tag && git push --follow-tags
   ```

Pushes without new versions still run the checks and redeploy the docs; the publish stage prints
"Nothing to stage" and passes. Running the pipeline again before you approve is safe: versions
already staged are skipped.

## One-time setup

1. **npm token.** Turn on two-factor authentication for your npm account, then create a granular access
   token limited to **staging** publishes for the `@og-ui` scope (read and write for `@og-ui/*`, with the
   staged-publishing restriction, so it can't publish directly). Give it an expiry. Keep it out of the
   repo; it goes into the pipeline's environment as `NPM_TOKEN`. To check it:

   ```bash
   pnpm build && NPM_TOKEN=<token> pnpm release:stage --dry-run
   ```

2. **Pipeline.** `veronica.yml` describes the stages. Create a compose project that points at this
   repository, branch `master`, with `deploy/docker-compose.yml` as the compose file and `NPM_TOKEN` as
   an environment variable.

3. **Routing.** The docs container (`og-ui-docs`, port 80) and the MCP container (`og-ui-mcp`, port 3000)
   join the external `stack_default` network. Point your reverse proxy at `og-ui-docs:80`.

## What each stage does

| Stage | Image | Command |
|---|---|---|
| Install | `mcr.microsoft.com/playwright:v1.65.2-noble` | `pnpm install --frozen-lockfile` |
| Check | same | `pnpm check`: build, WCAG contrast check, axe + keyboard tests, CLI/MCP/React tests, typecheck |
| Build | `deploy/docker-compose.yml` on the deploy host | the docs as a static nginx image (`apps/docs/Dockerfile`) |
| Deploy + Health | | `docker compose up -d` on the deploy host; the proxy keeps routing `ui.ogom.in` to `og-ui-docs` |
| Stage publish | `node:24` (npm upgraded to 11.15+) | `pnpm release:stage`: `changeset publish-plan` → `changeset pack` → `npm stage publish <tarball>` per package |

`scripts/release/stage-publish.mjs` writes the token to a temporary npmrc outside the checkout and
deletes it afterwards. Changesets packs the tarballs (rewriting `workspace:` ranges to real
versions) and npm stages them.

Keep the Playwright image tag equal to the `@playwright/test` version in `apps/playground`.

## Rolling back

- **Docs:** roll back to an earlier healthy commit from the project page in Veronica. A failed
  compose deploy restores the previous commit by itself.
- **A staged version you don't want:** `npm stage reject <stage-id>`.
- **A published version:** publish a fixed patch (add a changeset, `pnpm version-packages`); use
  `npm deprecate @og-ui/<pkg>@<version> "<why>"` for the bad one. Avoid `npm unpublish`.

## Troubleshooting

| Message | Fix |
|---|---|
| `ui.ogom.in` doesn't load | Check DNS, the reverse-proxy route to `og-ui-docs:80`, and that `og-ui-docs` is running on `stack_default`. |
| `warning: secret NPM_TOKEN is listed … but not set` and `these versions were NOT staged` | Add `NPM_TOKEN` in Veronica: project → edit settings → Environment variables (`NPM_TOKEN=…`), then run the pipeline again. The docs still deploy without it. |
| `staged publishing needs npm >= 11.15` | The stage upgrades npm itself; check that the registry is reachable from Veronica. |
| `Nothing to stage` | Expected when no version changed. Run `pnpm version-packages` to release. |
| 403 from `npm stage publish` | The token expired or lacks write access to `@og-ui`; make a new one and update the env var. |
