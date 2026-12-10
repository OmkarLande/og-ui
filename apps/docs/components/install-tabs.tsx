'use client';

import { useState } from 'react';
import { CodeLines, CopyButton } from './code-block';
import { useFramework } from './framework-context';

const PMS = ['pnpm', 'npm', 'yarn', 'bun'] as const;
type Pm = (typeof PMS)[number];
const RUN: Record<Pm, string> = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bunx --bun' };
const ADD: Record<Pm, string> = { pnpm: 'pnpm add', npm: 'npm install', yarn: 'yarn add', bun: 'bun add' };

/** Installation: Command (the CLI, per package manager) or Manual (packages + framework-aware imports). */
export function InstallTabs({ cli, react }: { cli: string; react: boolean }) {
  const [mode, setMode] = useState<'command' | 'manual'>('command');
  const [pm, setPm] = useState<Pm>('pnpm');
  const { framework } = useFramework();

  const isReactFramework = framework === 'react' || framework === 'nextjs';
  const includeReact = react && isReactFramework;

  const command = `${RUN[pm]} @og-ui/cli add ${cli}${includeReact ? ' --react' : ''}`;
  const install = `${ADD[pm]} @og-ui/tokens @og-ui/core${includeReact ? ' @og-ui/react' : ''}`;
  const imports =
    framework === 'vue'
      ? `// main.ts\nimport '@og-ui/tokens/themes.css';\nimport '@og-ui/core/og-ui.css';\nimport { initOgUI } from '@og-ui/core/og-ui.js';\n\ninitOgUI();`
      : framework === 'angular'
        ? `// styles.css: @import '@og-ui/tokens/themes.css'; @import '@og-ui/core/og-ui.css';\n// app.component.ts\nimport { initOgUI } from '@og-ui/core/og-ui.js';\n\ninitOgUI();`
        : `import '@og-ui/tokens/themes.css';\nimport '@og-ui/core/og-ui.css';\nimport { initOgUI } from '@og-ui/core/og-ui.js';\n\ninitOgUI(); // once, for dialogs, menus, tabs, sliders, tables and toasts`;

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
