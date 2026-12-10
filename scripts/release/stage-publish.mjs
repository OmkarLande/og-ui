// Stages every public @og-ui/* package version that isn't on npm yet. Nothing goes live until
// you approve it on npmjs.com with 2FA. Run after `pnpm build` (the CLI's registry is built then).
//
//   NPM_TOKEN=... node scripts/release/stage-publish.mjs        # stage
//   node scripts/release/stage-publish.mjs --dry-run            # show what would be staged
//
// Needs npm >= 11.15 (npm stage) and a granular token that can only stage publishes.
// Changesets works out what is unpublished and packs it (pnpm rewrites workspace: ranges);
// npm stages each tarball.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dryRun = process.argv.includes('--dry-run');
const out = '.release';
const shell = process.platform === 'win32';
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: 'inherit', shell, ...opts });
const capture = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], shell, ...opts });

// npm >= 11.15 has `npm stage`.
const [major, minor] = capture('npm', ['-v']).trim().split('.').map(Number);
if (major < 11 || (major === 11 && minor < 15)) {
  console.error(`npm ${major}.${minor} is too old: staged publishing needs npm >= 11.15 (npm i -g npm@11).`);
  process.exit(1);
}

// The token goes into a throwaway npmrc outside the checkout, never into the repo.
const env = { ...process.env };
const noToken = !dryRun && !process.env.NPM_TOKEN;
let npmrc;
if (!dryRun && !noToken) {
  npmrc = join(tmpdir(), `og-ui-npmrc-${process.pid}`);
  writeFileSync(npmrc, `//registry.npmjs.org/:_authToken=${process.env.NPM_TOKEN}\n`, { mode: 0o600 });
  env.NPM_CONFIG_USERCONFIG = npmrc;
}

try {
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  run('pnpm', ['exec', 'changeset', 'publish-plan', '-o', `${out}/plan.json`]);
  const plan = JSON.parse(readFileSync(`${out}/plan.json`, 'utf8')).plan.flat().filter((p) => p.kind === 'publish');
  if (plan.length === 0) {
    console.log('Nothing to stage: every package version is already on npm.');
    process.exit(0);
  }
  // Without a token, say what's waiting and pass, so the rest of the pipeline (the docs) still ships.
  if (noToken) {
    console.warn(`\nNPM_TOKEN is not set, so these versions were NOT staged:`);
    for (const p of plan) console.warn(`  - ${p.name}@${p.version}`);
    console.warn('Add NPM_TOKEN to the Veronica project env and run the pipeline again.');
    process.exit(0);
  }

  run('pnpm', ['exec', 'changeset', 'pack', '--from-publish-plan', `${out}/plan.json`, '--out-dir', `${out}/packs`]);

  for (const pkg of plan) {
    const spec = `${pkg.name}@${pkg.version}`;
    const tarball = join(out, 'packs', 'packages', `${pkg.name.replace(/^@/, '').replace('/', '-')}-${pkg.version}.tgz`);
    if (!existsSync(tarball)) throw new Error(`Missing tarball for ${spec}: ${tarball}`);

    // A re-run before you approve shouldn't stage the same version twice.
    if (!dryRun) {
      try {
        // [{ id, packageName, version, status: "validating" | ... }]; a rejected one can be staged again.
        const staged = JSON.parse(capture('npm', ['stage', 'list', pkg.name, '--json'], { env }));
        const waiting = staged.find((s) => s.version === pkg.version && !/reject/i.test(s.status ?? ''));
        if (waiting) {
          console.log(`  = ${spec} is already staged (${waiting.id}, ${waiting.status}), waiting for approval`);
          continue;
        }
      } catch {
        // No staged versions yet (or the list failed): try to stage it.
      }
    }

    const args = ['stage', 'publish', tarball, '--access', pkg.access ?? 'public', '--tag', pkg.tag ?? 'latest'];
    if (dryRun) args.push('--dry-run');
    console.log(`\n→ npm ${args.join(' ')}`);
    run('npm', args, { env });
    console.log(`  ✓ ${spec} ${dryRun ? 'would be staged' : 'staged'}`);
  }

  if (!dryRun) {
    console.log('\nApprove each version on https://www.npmjs.com (Settings → Staged packages) with 2FA,');
    console.log('or run `npm stage list` and `npm stage approve <stage-id>` locally.');
  }
} finally {
  if (npmrc) rmSync(npmrc, { force: true });
}
