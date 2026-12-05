# Releasing OG UI

Versions and changelogs come from [Changesets](https://github.com/changesets/changesets). Veronica
(veronica.ogom.in) runs the pipeline in `veronica.yml` on every push to `master`:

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

### 1. Veronica: pass secrets to build stages

`veronica.yml` lists `secrets: [NPM_TOKEN]`: Veronica passes those project env vars to
`on: veronica` stages and masks them as `****` in logs. That needs Veronica at commit `2893518` or
later (deployed 2026-12-05). An older Veronica stops with `unknown key "secrets"`.

### 2. The repository

Veronica clones from GitHub, so push this repo to `github.com/OmkarLande/og-ui` (private repos
need a read-only `git_token` on the Veronica project).

### 3. The npm token

1. On npmjs.com, make sure two-factor authentication is on for your account.
2. Create a **granular access token** that can only **stage** publishes for the `@og-ui` scope:
   read and write for `@og-ui/*`, and the option that restricts it to staged publishing, so it
   can't publish directly. Give it an expiry, and set yourself a reminder to rotate it.
3. Keep it out of the repo and out of chat; it goes straight into Veronica (next step).

Check the token from a terminal before trusting it (this stages nothing but proves the token is
accepted):

```bash
pnpm build && NPM_TOKEN=<token> pnpm release:stage --dry-run
```

### 4. The Veronica project

In the Veronica dashboard (or with its MCP tools), create an **image** project:

| Setting | Value |
|---|---|
| Name | `og-ui` |
| Repo URL | `https://github.com/OmkarLande/og-ui` |
| Branch | `master` |
| Dockerfile / context / port | `apps/docs/Dockerfile`, `.`, `80` (also set in `veronica.yml`) |
| Domain | `ui.ogom.in` |
| Auto deploy | on (deploys on push) |
| Env | `NPM_TOKEN` = the staging token (stored encrypted) |

Point `ui.ogom.in` at **Veronica's own server** in DNS: an `A` record to `201.18.203.49`, the same
as `veronica.ogom.in`. Veronica's Caddy only routes image-mode projects that run on its own server,
so the project stays on the default server ("local"), not on vps1 (`187.127.130.175`, where
the compose apps like donna live). Then start the first build.

### 5. The first release

`@og-ui/core@0.0.1` and `@og-ui/cli@0.0.1` are already on npm as placeholders, and `@og-ui/mcp`
needs a `@og-ui/cli` with the new registry code. The `first-beta` changeset therefore bumps every
package to `0.1.0`: run step 2 of "Day to day" once the setup above is done.

## What each stage does

| Stage | Image | Command |
|---|---|---|
| Install | `mcr.microsoft.com/playwright:v1.65.2-noble` | `pnpm install --frozen-lockfile` |
| Check | same | `pnpm check`: build, WCAG contrast check, axe + keyboard tests, CLI/MCP/React tests, typecheck |
| Build | `apps/docs/Dockerfile` | the docs as a static nginx image |
| Deploy + Health | | swaps `ui.ogom.in` to the new container |
| Stage publish | `node:24` (npm upgraded to 11.15+) | `pnpm release:stage`: `changeset publish-plan` → `changeset pack` → `npm stage publish <tarball>` per package |

`scripts/release/stage-publish.mjs` writes the token to a temporary npmrc outside the checkout and
deletes it afterwards. Changesets packs the tarballs (rewriting `workspace:` ranges to real
versions) and npm stages them.

Keep the Playwright image tag equal to the `@playwright/test` version in `apps/playground`.

## Rolling back

- **Docs:** Veronica keeps the previous images; roll back from the project page.
- **A staged version you don't want:** `npm stage reject <stage-id>`.
- **A published version:** publish a fixed patch (add a changeset, `pnpm version-packages`); use
  `npm deprecate @og-ui/<pkg>@<version> "<why>"` for the bad one. Avoid `npm unpublish`.

## Troubleshooting

| Message | Fix |
|---|---|
| `unknown key "secrets"` | Veronica is older than commit `2893518` (setup step 1). |
| `ui.ogom.in` doesn't load | Check its `A` record is `201.18.203.49` (Veronica's server), not vps1. |
| `warning: secret NPM_TOKEN is listed … but not set` and `these versions were NOT staged` | Add `NPM_TOKEN` in Veronica: project → edit settings → Environment variables (`NPM_TOKEN=…`), then run the pipeline again. The docs still deploy without it. |
| `staged publishing needs npm >= 11.15` | The stage upgrades npm itself; check that the registry is reachable from Veronica. |
| `Nothing to stage` | Expected when no version changed. Run `pnpm version-packages` to release. |
| 403 from `npm stage publish` | The token expired or lacks write access to `@og-ui`; make a new one and update the env var. |
