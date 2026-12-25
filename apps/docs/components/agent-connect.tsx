'use client';

import { useState, type KeyboardEvent } from 'react';
import { agents } from '../lib/agents';
import { CopyButton } from './code-block';

/**
 * Accessible, React-controlled agent connection tabs (Claude Code, Codex, Gemini, Cursor, VS Code, Windsurf…)
 * with arrow-key navigation and copyable macOS/Linux + Windows PowerShell commands.
 */
export function AgentConnect() {
  const [selectedId, setSelectedId] = useState(agents[0]!.id);
  const [partIdx, setPartIdx] = useState(0);

  const current = agents.find((a) => a.id === selectedId) ?? agents[0]!;

  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = agents.findIndex((a) => a.id === selectedId);
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % agents.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + agents.length) % agents.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = agents.length - 1;
    else return;

    e.preventDefault();
    const target = agents[next]!;
    setSelectedId(target.id);
    setPartIdx(0);
    document.getElementById(`agent-tab-${target.id}`)?.focus();
  };

  const renderCmd = (c: (typeof current.commands)[number]) => (
    <div key={c.label} className="agent-cmd">
      <p className="agent-cmd__label">{c.label}</p>
      {(c.windows ? [['macOS · Linux', c.code], ['Windows · PowerShell', c.windows]] : [['Command', c.code]]).map(([os, code]) => (
        <div key={os} className="agent-cmd__block">
          <div className="agent-cmd__head">
            <span>{os}</span>
            <CopyButton text={code!} className="agent-copy-btn" />
          </div>
          <pre className="agent-cmd__code">
            <code>{code}</code>
          </pre>
        </div>
      ))}
    </div>
  );

  const hasParts = current.commands.some((c) => Boolean(c.windows)) && current.commands.length >= 2;
  const safePartIdx = Math.min(partIdx, current.commands.length - 1);

  return (
    <div className="agent-wrap" data-reveal>
      <div className="agent-tabs" role="tablist" aria-label="Coding agent" onKeyDown={onTabKeyDown}>
        {agents.map((a) => {
          const active = a.id === selectedId;
          return (
            <button
              key={a.id}
              type="button"
              className="agent-tab"
              role="tab"
              id={`agent-tab-${a.id}`}
              aria-controls={`agent-panel-${a.id}`}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => {
                setSelectedId(a.id);
                setPartIdx(0);
              }}
            >
              <img
                src={`/assets/icons/${a.icon}`}
                alt=""
                width={16}
                height={16}
                className={a.ink ? 'is-ink' : undefined}
              />
              <span>{a.name}</span>
            </button>
          );
        })}
      </div>

      <div
        className="agent-panel"
        role="tabpanel"
        id={`agent-panel-${current.id}`}
        aria-labelledby={`agent-tab-${current.id}`}
      >
        <p className="agent-note">{current.intro}</p>
        {current.link && (
          <p className="btn-row">
            <a className="d-btn d-btn--primary" href={current.link.href}>
              {current.link.label}
            </a>
          </p>
        )}

        {hasParts ? (
          <>
            <div className="agent-parts" role="tablist" aria-label={`${current.name} install mode`}>
              {current.commands.map((c, j) => (
                <button
                  key={c.label}
                  type="button"
                  role="tab"
                  className="agent-part"
                  aria-selected={safePartIdx === j}
                  onClick={() => setPartIdx(j)}
                >
                  {c.tab ?? c.label}
                </button>
              ))}
            </div>
            <div>{renderCmd(current.commands[safePartIdx]!)}</div>
          </>
        ) : (
          <div className={current.commands.length >= 2 ? 'agent-pair' : undefined}>
            {current.commands.map(renderCmd)}
          </div>
        )}
      </div>
    </div>
  );
}
