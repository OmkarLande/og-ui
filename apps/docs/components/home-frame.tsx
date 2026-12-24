'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { themes } from '@og-ui/tokens';
import { initOgUI } from '@og-ui/core/og-ui.js';
import { attachComponentMicroMotion } from '../lib/component-micro-motion';
import { usePreviewMode } from './site-mode';

gsap.registerPlugin(useGSAP);

const CONTRIBUTION_MONTHS = [
  { label: 'Dec', pct: 58, amount: '$2,420' },
  { label: 'Jan', pct: 84, amount: '$3,510' },
  { label: 'Feb', pct: 68, amount: '$2,840' },
  { label: 'Mar', pct: 94, amount: '$3,960' },
  { label: 'Apr', pct: 50, amount: '$2,100' },
] as const;

const WORKSPACE_MENU = [
  { id: 'documents', label: 'Documents' },
  { id: 'budget', label: 'Budget' },
  { id: 'reports', label: 'Reports' },
  { id: 'goals', label: 'Goals' },
  { id: 'calendar', label: 'Calendar' },
] as const;

const SUPPORT_MENU = [
  { id: 'help', label: 'Help Center' },
  { id: 'docs', label: 'Docs' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'status', label: 'Status' },
  { id: 'community', label: 'Community' },
] as const;

/**
 * Interactive 4-column component showcase wired to live OG UI CSS and GSAP micro-motion.
 * Preserves `.app__pane--open` and theme button names (including Neubrutalism) for E2E verification.
 */
export function HomeFrame() {
  const [theme, setTheme] = useState('clean');
  const { mode, setMode } = usePreviewMode();
  const [activeMonth, setActiveMonth] = useState<number>(0);
  const [payoutAmount, setPayoutAmount] = useState<number>(2500);
  const [activeNav, setActiveNav] = useState<string>('documents');
  const [goalName, setGoalName] = useState<string>('');
  const [goalSaved, setGoalSaved] = useState<boolean>(false);
  const [reportNote, setReportNote] = useState<string>('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    initOgUI(el);
    return attachComponentMicroMotion(el);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.wb-grid > .wb-col > .og-card, .wb-grid > .wb-col > .wb-nav-pair',
          { autoAlpha: 0.78, y: 6 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.28,
            stagger: 0.025,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
          },
        );
      });
    },
    { scope: ref, dependencies: [theme, mode], revertOnUpdate: true },
  );

  const frameStyle: (CSSProperties & Record<string, string>) | undefined =
    theme === 'clean'
      ? mode === 'dark'
        ? { '--og-accent': '#fafafa', '--og-accent-contrast': '#09090b' }
        : { '--og-accent': '#18181b', '--og-accent-contrast': '#ffffff' }
      : undefined;

  const sliderPct = ((payoutAmount - 50) / (10000 - 50)) * 100;

  return (
    <div
      ref={ref}
      className="app__pane app__pane--open og-live"
      data-og-theme={theme}
      data-og-mode={mode}
      style={frameStyle}
    >
      <div className="app-open__bar" role="group" aria-label="Theme">
        {themes.map((t) => (
          <button
            key={t.name}
            type="button"
            className="og-button og-button--sm og-button--ghost"
            aria-pressed={t.name === theme}
            onClick={() => setTheme(t.name)}
          >
            {t.label.split(' / ')[0]}
          </button>
        ))}
        <button
          type="button"
          className="og-button og-button--sm"
          aria-pressed={mode === 'dark'}
          onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
        >
          Dark mode
        </button>
        {/* Phones: compact select so every target stays 44px. */}
        <div className="app-open__pick">
          <span className="og-select">
            <select aria-label="Theme" value={theme} onChange={(e) => setTheme(e.target.value)}>
              {themes.map((t) => (
                <option key={t.name} value={t.name}>
                  {t.label.split(' / ')[0]}
                </option>
              ))}
            </select>
          </span>
          <button
            type="button"
            className="og-button"
            aria-pressed={mode === 'dark'}
            onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
          >
            Dark
          </button>
        </div>
      </div>

      <div className="app-open__stage">
        <div className="wb-grid">
          <div className="wb-col">
            <article className="og-card wb-card">
              <div className="wb-btn-row">
                <button type="button" className="og-button og-button--primary og-button--sm">
                  Button →
                </button>
                <button type="button" className="og-button og-button--sm">
                  Secondary
                </button>
                <button type="button" className="og-button og-button--sm og-button--ghost">
                  Outline
                </button>
              </div>

              <label className="og-field">
                <span className="og-sr-only">Name</span>
                <input className="og-input" type="text" placeholder="Name" aria-label="Name" />
              </label>

              <label className="og-field">
                <span className="og-sr-only">Message</span>
                <textarea className="og-input og-input--multiline" rows={3} placeholder="Message" aria-label="Message" />
              </label>

              <div className="wb-control-strip">
                <div className="wb-badges">
                  <span className="og-badge og-badge--accent og-badge--solid">Badge</span>
                  <span className="og-badge">Secondary</span>
                </div>
                <div className="wb-toggles">
                  <input
                    type="radio"
                    name="wb-radio"
                    className="og-radio"
                    defaultChecked
                    aria-label="Option A"
                  />
                  <input type="radio" name="wb-radio" className="og-radio" aria-label="Option B" />
                  <input type="checkbox" className="og-checkbox" defaultChecked aria-label="Confirm" />
                  <input type="checkbox" role="switch" className="og-switch" defaultChecked aria-label="Toggle" />
                </div>
              </div>

              <div className="wb-action-split">
                <button
                  type="button"
                  className="og-button og-button--sm"
                  data-og-open="wb-alert-dialog"
                >
                  Alert Dialog
                </button>
                <div className="og-segmented" role="radiogroup" aria-label="Share action" data-og-segmented>
                  <button
                    type="button"
                    role="radio"
                    aria-checked="true"
                    className="og-segmented__item"
                  >
                    Button Group
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked="false"
                    className="og-segmented__item"
                  >
                    More
                  </button>
                </div>
              </div>
            </article>

            <div className="wb-nav-pair">
              <article className="og-card wb-menu-card">
                <p className="wb-menu-card__title">Planning</p>
                <ul className="wb-menu-list">
                  {WORKSPACE_MENU.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="wb-menu-item"
                        aria-current={activeNav === item.id ? 'true' : undefined}
                        onClick={() => setActiveNav(item.id)}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="og-card wb-menu-card">
                <p className="wb-menu-card__title">Support</p>
                <ul className="wb-menu-list">
                  {SUPPORT_MENU.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="wb-menu-item"
                        aria-current={activeNav === item.id ? 'true' : undefined}
                        onClick={() => setActiveNav(item.id)}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
          <div className="wb-col">
            <article className="og-card wb-card">
              <header className="og-card__header">
                <h3 className="og-card__title">Contribution History</h3>
                <p className="og-card__description">Last 5 months of activity · {CONTRIBUTION_MONTHS[activeMonth]!.amount}</p>
              </header>

              <div className="wb-bars" role="group" aria-label="Monthly contributions">
                {CONTRIBUTION_MONTHS.map((m, idx) => (
                  <button
                    key={m.label}
                    type="button"
                    className={idx === activeMonth ? 'wb-bar is-active' : 'wb-bar'}
                    aria-label={`${m.label}: ${m.amount}`}
                    aria-pressed={idx === activeMonth}
                    onClick={() => setActiveMonth(idx)}
                  >
                    <span className="wb-bar__track">
                      <span className="wb-bar__fill" style={{ height: `${m.pct}%` }} />
                    </span>
                    <span className="wb-bar__label">{m.label}</span>
                  </button>
                ))}
              </div>

              <div className="wb-mini-stats">
                <div className="wb-mini-stat">
                  <span className="wb-mini-stat__eyebrow">Upcoming</span>
                  <strong className="wb-mini-stat__val">May 2026</strong>
                  <span className="og-card__description">Scheduled</span>
                </div>
                <div className="wb-mini-stat">
                  <span className="wb-mini-stat__eyebrow">Savings Plan</span>
                  <strong className="wb-mini-stat__val">Accelerated</strong>
                  <span className="og-card__description">Recurring</span>
                </div>
              </div>

              <button
                type="button"
                className="og-button og-button--primary wb-full"
                onClick={() => setReportNote(`Selected ${CONTRIBUTION_MONTHS[activeMonth]!.label}: ${CONTRIBUTION_MONTHS[activeMonth]!.amount}`)}
              >
                View Full Report
              </button>
              {reportNote && (
                <p className="og-card__description" role="status">
                  {reportNote}
                </p>
              )}
            </article>

            <article className="og-card wb-card">
              <header className="og-card__header">
                <p className="og-card__description">Claimable Balance</p>
                <p className="wb-kpi">$1,211.29</p>
                <span className="og-status og-status--warning">
                  <span className="og-status__dot" aria-hidden="true" />
                  <span className="og-status__label">Pending Setup</span>
                </span>
              </header>

              <dl className="wb-ledger">
                <div>
                  <dt>Net Royalties</dt>
                  <dd>$1,248.75</dd>
                </div>
                <div>
                  <dt>Processing Fee</dt>
                  <dd>-$37.46</dd>
                </div>
                <div className="wb-ledger__total">
                  <dt>Total Ready to Claim</dt>
                  <dd>$1,211.29</dd>
                </div>
              </dl>
            </article>
          </div>
          <div className="wb-col">
            <article className="og-card wb-card">
              <header className="og-card__header">
                <h3 className="og-card__title">Set a new milestone</h3>
                <p className="og-card__description">Define your target and pace upcoming releases.</p>
              </header>

              <label className="og-field">
                <span className="og-label">Goal Name</span>
                <input
                  className="og-input"
                  type="text"
                  placeholder="e.g. Design System v2"
                  value={goalName}
                  onChange={(e) => {
                    setGoalName(e.target.value);
                    if (goalSaved) setGoalSaved(false);
                  }}
                />
              </label>

              <div className="wb-form-row">
                <label className="og-field">
                  <span className="og-label">Target Amount</span>
                  <input className="og-input" type="text" defaultValue="$15,000" />
                </label>
                <label className="og-field">
                  <span className="og-label">Target Date</span>
                  <input className="og-input" type="text" defaultValue="Dec 2026" />
                </label>
              </div>

              <div className="wb-stack-btns">
                <button
                  type="button"
                  className="og-button og-button--primary wb-full"
                  onClick={() => setGoalSaved(true)}
                >
                  {goalSaved ? 'Milestone Created' : 'Create Goal'}
                </button>
                <button
                  type="button"
                  className="og-button wb-full"
                  onClick={() => {
                    setGoalName('');
                    setGoalSaved(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </article>

            <article className="og-card wb-card">
              <header className="og-card__header">
                <h3 className="og-card__title">Payout Threshold</h3>
                <p className="og-card__description">Set the minimum balance before a payout runs.</p>
              </header>

              <label className="og-field">
                <span className="og-label">Preferred Currency</span>
                <span className="og-select">
                  <select defaultValue="usd">
                    <option value="usd">USD — United States Dollar</option>
                    <option value="eur">EUR — Euro</option>
                    <option value="gbp">GBP — British Pound</option>
                  </select>
                </span>
              </label>

              <div className="og-field">
                <div className="wb-slider-head">
                  <label htmlFor="wb-payout-slider" className="og-label">
                    Minimum Payout Amount
                  </label>
                  <strong className="wb-slider-val">${payoutAmount.toLocaleString('en-US')}.00</strong>
                </div>
                <input
                  id="wb-payout-slider"
                  type="range"
                  className="og-slider"
                  min={50}
                  max={10000}
                  step={50}
                  value={payoutAmount}
                  style={{ '--og-slider-pct': `${sliderPct}%` } as CSSProperties}
                  onChange={(e) => setPayoutAmount(Number(e.target.value))}
                />
                <div className="wb-slider-bounds">
                  <span>$50 (MIN)</span>
                  <span>$10,000 (MAX)</span>
                </div>
              </div>
            </article>
          </div>
          <div className="wb-col">
            <article className="og-card wb-card wb-empty">
              <span className="wb-empty__icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                  <path d="M9 3.5v11M3.5 9h11" />
                </svg>
              </span>
              <h3 className="og-card__title">Distribute Release</h3>
              <p className="og-card__description">
                Publish your design tokens across React, Next.js, Vue, and Angular workspaces.
              </p>
              <a className="og-button og-button--primary og-button--sm" href="/docs/components/">
                Create Release
              </a>
            </article>

            <article className="og-card wb-card">
              <div className="wb-analytics-head">
                <div>
                  <h3 className="og-card__title">Analytics</h3>
                  <div className="wb-analytics-kpi">
                    <span>418.2K Visitors</span>
                    <span className="og-badge og-badge--success">+10%</span>
                  </div>
                </div>
                <a className="og-button og-button--sm" href="/docs/components/stat/">
                  View Analytics
                </a>
              </div>
              <svg className="wb-sparkline" viewBox="0 0 240 68" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="wb-spark-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 52 L38 40 L74 44 L112 31 L148 48 L186 24 L238 36 L238 66 L2 66 Z"
                  fill="url(#wb-spark-fill)"
                />
                <path
                  d="M2 52 L38 40 L74 44 L112 31 L148 48 L186 24 L238 36"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </article>

            <article className="og-card wb-card">
              <header className="og-card__header">
                <h3 className="og-card__title">Notifications</h3>
                <p className="og-card__description">Choose which activity alerts to receive.</p>
              </header>

              <div className="wb-notif-list">
                <label className="og-check wb-notif-item">
                  <input type="checkbox" className="og-checkbox" defaultChecked />
                  <span>
                    <strong>Transaction alerts</strong>
                    <small>Deposits, withdrawals, and transfers.</small>
                  </span>
                </label>
                <label className="og-check wb-notif-item">
                  <input type="checkbox" className="og-checkbox" defaultChecked />
                  <span>
                    <strong>Security alerts</strong>
                    <small>Login attempts and API key changes.</small>
                  </span>
                </label>
                <label className="og-check wb-notif-item">
                  <input type="checkbox" className="og-checkbox" />
                  <span>
                    <strong>Weekly summary</strong>
                    <small>Component usage digest every Monday.</small>
                  </span>
                </label>
              </div>
            </article>
          </div>
        </div>
      </div>

      <dialog id="wb-alert-dialog" className="og-dialog" aria-labelledby="wb-alert-title">
        <div className="og-dialog__header">
          <h2 id="wb-alert-title" className="og-dialog__title">
            Publish theme tokens?
          </h2>
          <button type="button" className="og-dialog__close" data-og-close aria-label="Close dialog" />
        </div>
        <div className="og-dialog__body">
          <p className="og-card__description">
            This dialog inherits the active theme ({theme} · {mode}) directly inside the workbench.
          </p>
        </div>
        <div className="og-dialog__footer">
          <button type="button" className="og-button" data-og-close>
            Cancel
          </button>
          <button type="button" className="og-button og-button--primary" data-og-close>
            Continue
          </button>
        </div>
      </dialog>
    </div>
  );
}
