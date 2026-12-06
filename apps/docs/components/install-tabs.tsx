'use client';

import { useState } from 'react';
import { CodeLines, CopyButton } from './code-block';

const PMS = ['pnpm', 'npm', 'yarn', 'bun'] as const;
type Pm = (typeof PMS)[number];
const RUN: Record<Pm, string> = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bunx --bun' };
const ADD: Record<Pm, string> = { pnpm: 'pnpm add', npm: 'npm install', yarn: 'yarn add', bun: 'bun add' };

/** Installation: Command (the CLI, per package manager) or Manual (packages + imports). */
export function InstallTabs({ cli, react }: { cli: string; react: boolean }) {
  const [mode, setMode] = useState<'command' | 'manual'>('command');
  const [pm, setPm] = useState<Pm>('pnpm');

  const command = `${RUN[pm]} @og-ui/cli add ${cli}${react ? ' --react' : ''}`;
  const install = `${ADD[pm]} @og-ui/tokens @og-ui/core${react ? ' @og-ui/react' : ''}`;
  const imports = `import '@og-ui/tokens/themes.css';
import '@og-ui/core/og-ui.css';
import { initOgUI } from '@og-ui/core/og-ui.js';

initOgUI(); // once, for dialogs, menus, tabs, sliders, tables and toasts`;

  return (
    <div className="d-install">
      <div className="d-install__modes" role="group" aria-label="Installation method">
        {(['command', 'manual'] as const).map((m) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
            {m === 'command' ? 'Command' : 'Manual'}
          </button>
        ))}
      </div>

      <div className="d-code">
        <div className="d-code__bar">
          <div className="d-code__tabs" role="group" aria-label="Package manager">
            {PMS.map((p) => (
              <button key={p} type="button" aria-pressed={pm === p} onClick={() => setPm(p)}>
                {p}
              </button>
            ))}
          </div>
          <CopyButton text={mode === 'command' ? command : install} />
        </div>
        <CodeLines code={mode === 'command' ? command : install} />
      </div>

      {mode === 'manual' && (
        <>
          <p className="d-install__step">Then import the styles and start the behaviour script once, in your app’s entry file:</p>
          <div className="d-code">
            <div className="d-code__bar">
              <span className="d-code__lang">ts</span>
              <CopyButton text={imports} />
            </div>
            <CodeLines code={imports} />
          </div>
        </>
      )}
    </div>
  );
}
