'use client';

import type { CSSProperties, ReactNode } from 'react';

interface ShowcaseCard {
  id: string;
  title: string;
  theme: string;
  themeLabel: string;
  mode: 'light' | 'dark';
  href: string;
  accentStyle?: CSSProperties & Record<string, string>;
  render: () => ReactNode;
}

const CLEAN_DARK_STYLE = {
  '--og-accent': '#fafafa',
  '--og-accent-contrast': '#09090b',
} as CSSProperties & Record<string, string>;

const CLEAN_LIGHT_STYLE = {
  '--og-accent': '#18181b',
  '--og-accent-contrast': '#ffffff',
} as CSSProperties & Record<string, string>;

const COLUMNS: ShowcaseCard[][] = [
  [
    {
      id: 'col1-stat',
      title: 'Revenue Overview',
      theme: 'clean',
      themeLabel: 'Clean · Dark',
      mode: 'dark',
      href: '/docs/components/stat/',
      accentStyle: CLEAN_DARK_STYLE,
      render: () => (
        <div className="og-card hw-mini">
          <div className="hw-mini__head">
            <div>
              <p className="og-card__description">Monthly revenue</p>
              <p className="hw-mini__kpi">$48,240</p>
            </div>
            <span className="og-badge og-badge--success">+18.4%</span>
          </div>
          <div className="hw-bars" aria-hidden="true">
            <span style={{ height: '42%' }} />
            <span style={{ height: '64%' }} />
            <span style={{ height: '52%' }} />
            <span style={{ height: '78%' }} />
            <span style={{ height: '68%' }} />
            <span className="is-peak" style={{ height: '94%' }} />
          </div>
          <div className="hw-mini__row">
            <span className="og-status og-status--success">
              <span className="og-status__dot" />
              <span className="og-status__label">Settled</span>
            </span>
            <span className="hw-mini__meta">Dec cycle</span>
          </div>
        </div>
      ),
    },
    {
      id: 'col1-clay',
      title: 'Workspace Controls',
      theme: 'clay',
      themeLabel: 'Clay · Light',
      mode: 'light',
      href: '/docs/components/switch/',
      render: () => (
        <div className="og-card hw-mini">
          <div className="hw-mini__head">
            <div>
              <p className="og-card__title">Cloud Sync</p>
              <p className="og-card__description">Real-time edge state</p>
            </div>
            <span className="og-badge og-badge--accent og-badge--solid">Active</span>
          </div>
          <div className="hw-mini__stack">
            <div className="hw-toggle-row">
              <span>Auto deploy</span>
              <span className="hw-toggle hw-toggle--on">
                <span />
              </span>
            </div>
            <div className="hw-toggle-row">
              <span>Preview URLs</span>
              <span className="hw-toggle">
                <span />
              </span>
            </div>
          </div>
          <div className="hw-mini__row">
            <span className="og-button og-button--primary og-button--sm">Save settings</span>
            <span className="og-chip">3 regions</span>
          </div>
        </div>
      ),
    },
    {
      id: 'col1-glass',
      title: 'Command Palette',
      theme: 'glass',
      themeLabel: 'Glass · Dark',
      mode: 'dark',
      href: '/docs/components/command/',
      render: () => (
        <div className="og-card hw-mini">
          <div className="hw-cmd-search">
            <span>Jump to component…</span>
            <span className="og-kbd">⌘K</span>
          </div>
          <div className="hw-cmd-list">
            <div className="hw-cmd-item is-active">
              <span>Switch theme</span>
              <span className="og-badge og-badge--accent">T</span>
            </div>
            <div className="hw-cmd-item">
              <span>Add Dialog primitive</span>
              <span className="hw-mini__meta">CLI</span>
            </div>
            <div className="hw-cmd-item">
              <span>Copy React tokens</span>
              <span className="hw-mini__meta">TSX</span>
            </div>
          </div>
        </div>
      ),
    },
  ],
  [
    {
      id: 'col2-light-hero',
      title: 'Team Plans & Billing',
      theme: 'clean',
      themeLabel: 'Clean · Light',
      mode: 'light',
      href: '/docs/components/card/',
      accentStyle: CLEAN_LIGHT_STYLE,
      render: () => (
        <div className="og-card hw-mini hw-mini--editorial">
          <div className="hw-mini__head">
            <span className="og-badge">v1.0 Contract</span>
            <div className="og-avatar-group">
              <span className="og-avatar og-avatar--sm og-avatar--1">NW</span>
              <span className="og-avatar og-avatar--sm og-avatar--3">SN</span>
              <span className="og-avatar og-avatar--sm og-avatar--5">HS</span>
            </div>
          </div>
          <p className="hw-mini__headline">Design with tokens your team already ships.</p>
          <p className="og-card__description">Zero CSS rewrites across 47 primitives and 7 themes.</p>
          <div className="hw-mini__plan">
            <div>
              <span className="hw-mini__price">$29</span>
              <span className="og-card__description">/mo</span>
            </div>
            <span className="og-button og-button--primary og-button--sm">Upgrade plan</span>
          </div>
        </div>
      ),
    },
    {
      id: 'col2-beam',
      title: 'Border Beam Tier',
      theme: 'aurora',
      themeLabel: 'Aurora · Dark',
      mode: 'dark',
      href: '/docs/components/beam/',
      render: () => (
        <div className="og-card og-beam hw-mini">
          <div className="hw-mini__head">
            <div>
              <p className="og-card__title">Production Cluster</p>
              <p className="og-card__description">99.99% SLA · Multi-region</p>
            </div>
            <span className="og-badge og-badge--accent og-badge--solid">Pro</span>
          </div>
          <div className="hw-mini__row">
            <span className="og-status og-status--success og-status--pulse">
              <span className="og-status__dot" />
              <span className="og-status__label">Healthy · 14ms</span>
            </span>
          </div>
          <span className="og-button og-button--primary og-button--sm">Deploy cluster</span>
        </div>
      ),
    },
    {
      id: 'col2-brutal',
      title: 'Sprint Status',
      theme: 'brutal',
      themeLabel: 'Brutal · Light',
      mode: 'light',
      href: '/docs/components/badge/',
      render: () => (
        <div className="og-card hw-mini">
          <div className="hw-mini__head">
            <p className="og-card__title">Q4 Design Sprint</p>
            <span className="og-badge og-badge--warning og-badge--solid">SHIP</span>
          </div>
          <p className="og-card__description">420 WCAG contrast pairs verified across every mode.</p>
          <div className="hw-mini__row">
            <span className="og-badge og-badge--success og-badge--solid">AA PASS</span>
            <span className="og-badge og-badge--accent">47 UI</span>
            <span className="og-button og-button--sm">Audit</span>
          </div>
        </div>
      ),
    },
  ],
  [
    {
      id: 'col3-liquid',
      title: 'Playback & Controls',
      theme: 'liquid-glass',
      themeLabel: 'Liquid · Dark',
      mode: 'dark',
      href: '/docs/components/slider/',
      render: () => (
        <div className="og-card hw-mini">
          <div className="hw-mini__head">
            <div>
              <p className="og-card__title">Studio Output</p>
              <p className="og-card__description">Specular depth tokens</p>
            </div>
            <span className="og-badge og-badge--accent">78%</span>
          </div>
          <div className="hw-meter">
            <span style={{ width: '78%' }} />
          </div>
          <div className="hw-mini__row">
            <span className="og-chip">48 kHz</span>
            <span className="og-button og-button--primary og-button--sm">Apply</span>
          </div>
        </div>
      ),
    },
    {
      id: 'col3-neu',
      title: 'System Health',
      theme: 'neumorphism',
      themeLabel: 'Neu · Light',
      mode: 'light',
      href: '/docs/components/progress/',
      render: () => (
        <div className="og-card hw-mini">
          <div className="hw-mini__head">
            <div>
              <p className="og-card__description">Cache Hit Rate</p>
              <p className="hw-mini__kpi">99.4%</p>
            </div>
            <span className="og-badge og-badge--success">Optimal</span>
          </div>
          <div className="hw-meter">
            <span style={{ width: '92%' }} />
          </div>
          <div className="hw-mini__row">
            <span className="og-button og-button--sm">Refresh</span>
            <span className="hw-mini__meta">Edge US-East</span>
          </div>
        </div>
      ),
    },
    {
      id: 'col3-timeline',
      title: 'Release Activity',
      theme: 'clean',
      themeLabel: 'Clean · Dark',
      mode: 'dark',
      href: '/docs/components/timeline/',
      accentStyle: CLEAN_DARK_STYLE,
      render: () => (
        <div className="og-card hw-mini">
          <p className="og-card__title">Recent deploys</p>
          <div className="hw-feed">
            <div className="hw-feed__item">
              <span className="og-avatar og-avatar--sm og-avatar--2">V1</span>
              <span className="hw-feed__name">@og-ui/react</span>
              <span className="og-badge og-badge--success">Live</span>
            </div>
            <div className="hw-feed__item">
              <span className="og-avatar og-avatar--sm og-avatar--4">CL</span>
              <span className="hw-feed__name">@og-ui/cli</span>
              <span className="og-badge og-badge--accent">105</span>
            </div>
            <div className="hw-feed__item">
              <span className="og-avatar og-avatar--sm og-avatar--6">TK</span>
              <span className="hw-feed__name">@og-ui/tokens</span>
              <span className="og-badge">420 AA</span>
            </div>
          </div>
        </div>
      ),
    },
  ],
];

function TileCard({ card, duplicate }: { card: ShowcaseCard; duplicate?: boolean }) {
  return (
    <a
      className="hw-tile"
      href={card.href}
      tabIndex={duplicate ? -1 : undefined}
    >
      <div
        className="hw-tile__stage og-live"
        data-og-theme={card.theme}
        data-og-mode={card.mode}
        style={card.accentStyle}
        aria-hidden="true"
      >
        {card.render()}
      </div>
      <div className="hw-tile__foot">
        <span className="hw-tile__title">{card.title}</span>
        <span className="hw-tile__theme">{card.themeLabel}</span>
      </div>
    </a>
  );
}

/**
 * 3-column vertical showcase wall of live OG UI themed mini-screens.
 * CSS vertical marquee runs infinitely on each column and pauses on hover / reduced-motion.
 */
export function HeroWorkbench() {
  return (
    <div className="hw-wall" data-gsap="hero-stage" aria-label="Live OG UI component gallery">
      <div className="hw-wall__cols">
        {COLUMNS.map((cards, colIndex) => {
          const reverse = colIndex === 1;
          return (
            <div
              key={colIndex}
              className={`hw-col ${reverse ? 'hw-col--down' : 'hw-col--up'}`}
            >
              <div className="hw-track">
                <div className="hw-track__group">
                  {cards.map((card) => (
                    <TileCard key={card.id} card={card} />
                  ))}
                </div>
                <div className="hw-track__group" aria-hidden="true">
                  {cards.map((card) => (
                    <TileCard key={`${card.id}-dup`} card={card} duplicate />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
