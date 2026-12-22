import { themes } from '@og-ui/tokens';
import { OgBrandMark } from '../../components/brand-mark';
import { CopyButton } from '../../components/code-block';
import { FrameworkShowcase } from '../../components/framework-showcase';
import { HeroWorkbench } from '../../components/hero-workbench';
import { HomeFrame } from '../../components/home-frame';
import { HomeMotion } from '../../components/home-motion';
import { HomeNav } from '../../components/home-nav';
import { MotionPauseButton } from '../../components/motion-pause-button';
import { NpmDownloadsStat } from '../../components/npm-downloads-stat';
import { OgInit } from '../../components/og-init';
import { components } from '../../lib/components';

const count = components.length;

const stripHtml = `<div class="strip">
  <span class="og-button og-button--primary og-button--sm">Deploy</span>
  <span class="og-button og-button--sm">Edit</span>
  <span class="og-badge og-badge--success">Live</span>
  <span class="og-switch-demo"><input type="checkbox" role="switch" class="og-switch" checked tabindex="-1" aria-hidden="true" /></span>
</div>`;

const heroFrameworks: { id: string; name: string; icon: string | null; badgeClass?: string }[] = [
  { id: 'react', name: 'React', icon: '/assets/icons/react.svg' },
  { id: 'nextjs', name: 'Next.js', icon: '/assets/icons/nextjs.svg', badgeClass: 'fw-tab__icon--next' },
  { id: 'vue', name: 'Vue', icon: '/assets/icons/vue.svg' },
  { id: 'angular', name: 'Angular', icon: '/assets/icons/angular.svg' },
  { id: 'svelte', name: 'Svelte', icon: '/assets/icons/svelte.svg' },
  { id: 'astro', name: 'Astro', icon: '/assets/icons/astro.svg' },
];

const agentLogos = [
  { name: 'Claude Code', icon: 'claude-code.svg', ink: false, pos: 1 },
  { name: 'Codex', icon: 'openai.svg', ink: true, pos: 2 },
  { name: 'Cursor', icon: 'cursor.svg', ink: true, pos: 3 },
  { name: 'Gemini CLI', icon: 'gemini.svg', ink: false, pos: 4 },
  { name: 'VS Code', icon: 'visual-studio-code.svg', ink: false, pos: 5 },
  { name: 'Windsurf', icon: 'windsurf.svg', ink: true, pos: 6 },
];

const faq: [string, string][] = [
  [
    'Does OG UI require Tailwind CSS or a heavy runtime?',
    'No. Every component is powered by pure CSS custom properties plus an optional 3 KB progressive enhancement script. Load two stylesheets from npm or the CLI and ship zero runtime style overhead.',
  ],
  [
    'Does it ship standalone React components like shadcn?',
    'Yes. @og-ui/react exports individual components like <OgButton />, <OgDialog />, <OgCard />, and <OgTabs />. Using `npx @og-ui/cli add button --react` copies `og-button.tsx` straight into your project.',
  ],
  [
    'How do Vue, Angular, and Next.js work with OG UI?',
    'Next.js uses the React wrappers and theme provider directly. Vue and Angular use idiomatic templates with OG UI classes and `initOgUI()` from `@og-ui/core/og-ui.js`. Every component doc page has live copyable tabs for all five.',
  ],
  [
    'How do I customize the brand accent colour across all 7 themes?',
    'Set `--og-accent` on `<html>` or any section container. Every button, badge, focus ring, border beam, and spotlight adapts automatically while maintaining WCAG contrast.',
  ],
  [
    'How are accessibility and contrast verified?',
    'Every release checks 420 foreground/background colour pairs across all 7 themes in light and dark modes for WCAG 2.2 AA compliance, alongside automated axe and Playwright keyboard navigation tests.',
  ],
];

export default function Home() {
  return (
    <HomeMotion>
      <a className="h-skip" href="#top">
        Skip to content
      </a>

      <HomeNav />

      <main id="top">
        <section className="h-hero" aria-labelledby="hero-h">
          <div className="h-wrap h-hero__inner">
            <div className="h-hero__copy">
              <span className="h-badge-pill" data-gsap="hero-badge">
                <span className="h-badge-pill__dot" aria-hidden="true" />
                <span>{count} components · 7 themes</span>
              </span>

              <h1 id="hero-h" data-gsap="hero-title">
                One library. Seven themes.
              </h1>

              <p className="h-hero__lead" data-gsap="hero-lead">
                Accessible components for React, Next.js, Vue, and Angular. Switch themes with one attribute.
              </p>

              <div className="h-hero__actions" data-gsap="hero-actions">
                <a className="h-btn h-btn--primary" href="/docs/installation/">
                  Get Started
                </a>
                <a className="h-btn h-btn--secondary" href="/docs/components/">
                  Components
                </a>
                <div className="h-cli-pill">
                  <code translate="no">npx @og-ui/cli init</code>
                  <CopyButton text="npx @og-ui/cli init" className="hw-pill" />
                </div>
              </div>

              <div className="h-hero__frameworks">
                <span>Works with</span>
                {heroFrameworks.map((fw) => (
                  <span key={fw.id} className="h-fw-item">
                    {fw.icon && (
                      <img
                        src={fw.icon}
                        alt=""
                        width={16}
                        height={16}
                        className={fw.badgeClass}
                      />
                    )}
                    <span>{fw.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <HeroWorkbench />
        </section>

        <section className="h-section" id="components" data-gsap="band" aria-labelledby="components-h">
          <div className="h-wrap">
            <div className="h-sec-head" data-gsap="reveal">
              <div className="h-sec-head__copy">
                <p className="h-eyebrow">Live Component Showcase</p>
                <h2 id="components-h">Every component, live in seven themes</h2>
                <p>Switch themes above the grid — real interactive controls powered by OG UI tokens.</p>
              </div>
              <a className="h-link" href="/docs/components/">
                Explore all {count} components
              </a>
            </div>

            <div className="app app--showcase" data-gsap="reveal">
              <HomeFrame />
            </div>
          </div>
        </section>

        <section className="h-section h-section--alt" id="themes" data-gsap="band" aria-labelledby="themes-h">
          <div className="h-wrap">
            <div className="h-sec-head" data-gsap="reveal">
              <div className="h-sec-head__copy">
                <p className="h-eyebrow">Frozen v1.0 Contract</p>
                <h2 id="themes-h">Seven distinct visual systems from identical markup</h2>
                <p>
                  Every theme implements raised, inset, and overlay surfaces plus semantic accents, motion curves, and
                  WCAG-checked contrast pairs.
                </p>
              </div>
            </div>

            <div className="themes-grid">
              {themes.map((t) => (
                <div key={t.name} className="theme-tile" data-gsap="reveal">
                  <p className="theme-tile__name">{t.label}</p>
                  <div
                    className="theme-tile__frame og-live"
                    data-og-theme={t.name}
                    data-og-mode="light"
                    dangerouslySetInnerHTML={{ __html: stripHtml }}
                  />
                </div>
              ))}
              <div className="theme-tile" data-gsap="reveal">
                <p className="theme-tile__name">Custom Accent Override</p>
                <div
                  className="theme-tile__frame og-live"
                  data-og-theme="clean"
                  data-og-mode="dark"
                  style={{ ['--og-accent' as string]: '#38bdf8', ['--og-accent-contrast' as string]: '#062033' }}
                  dangerouslySetInnerHTML={{ __html: stripHtml }}
                />
              </div>
            </div>

            <div className="figures" data-gsap="reveal">
              <div>
                <p className="figure-stat" data-gsap-count="7">7</p>
                <p className="figure-desc">themes, each with dedicated light and dark tokens</p>
              </div>
              <div>
                <p className="figure-stat" data-gsap-count={String(count)}>{count}</p>
                <p className="figure-desc">accessible components in CSS, React and the registry</p>
              </div>
              <div>
                <p className="figure-stat" data-gsap-count="420">420</p>
                <p className="figure-desc">colour pairs verified for WCAG 2.2 AA contrast</p>
              </div>
              <div>
                <p className="figure-stat" data-gsap-count="3" data-gsap-suffix=" KB">3 KB</p>
                <p className="figure-desc">gzipped progressive script; the rest is pure CSS</p>
              </div>
              <NpmDownloadsStat />
            </div>
          </div>
        </section>

        <section className="h-section" id="frameworks" data-gsap="band" aria-labelledby="frameworks-h">
          <div className="h-wrap">
            <div className="fw-center" data-gsap="reveal">
              <p className="h-eyebrow">Individuality &amp; Portability</p>
              <h2 id="frameworks-h">
                Clean <code translate="no">&lt;Og*&gt;</code> components in React. Idiomatic templates everywhere else.
              </h2>
              <p>
                Use typed <code translate="no">@og-ui/react</code> primitives like{' '}
                <code translate="no">&lt;OgButton /&gt;</code> or copy standalone <code translate="no">og-*.tsx</code>{' '}
                files straight into your repo.
              </p>
            </div>

            <div className="fw-center__stage">
              <FrameworkShowcase />
            </div>

            <div className="fw-points--3" data-gsap="reveal">
              <div className="fw-point">
                <h3>Component individuality</h3>
                <p>Each component lives in its own module with explicit props, ref forwarding, and accessible defaults.</p>
              </div>
              <div className="fw-point">
                <h3>Five-framework docs</h3>
                <p>Every example across all {count} component pages ships tested React, Next.js, Vue, Angular, and HTML code.</p>
              </div>
              <div className="fw-point">
                <h3>Zero runtime lock-in</h3>
                <p>Pure CSS custom properties at the core — adopt progressive scripts or React wrappers piecemeal.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="h-section h-section--alt h-section--collage" id="motion" data-gsap="band" aria-labelledby="motion-h">
          <div className="h-wrap">
            <div className="collage__grid">
              <div className="collage__intro" data-gsap="reveal">
                <p className="h-eyebrow">Motion &amp; Surfaces</p>
                <h2 id="motion-h">
                  Copy, paste, or build
                  <br />
                  across seven themes.
                </h2>
                <p>
                  Spotlight surfaces, animated border beams, bento grids, and number tickers adapt to every theme mode
                  automatically.
                </p>
                <MotionPauseButton />
              </div>
              <div className="collage__hero-card og-live" data-og-theme="clean" data-og-mode="dark" data-gsap="reveal">
                <article className="og-card og-beam collage-card">
                  <div className="collage-chrome">
                    <span className="collage-chrome__dot" />
                    <span className="collage-chrome__dot" />
                    <span className="collage-chrome__dot" />
                    <span className="collage-chrome__title">workspace.ogom.in</span>
                    <span className="og-badge og-badge--success">Live</span>
                  </div>
                  <div className="collage-hero-head">
                    <h3>Build once. Ship seven themes.</h3>
                    <p className="og-card__description">
                      Identical semantic markup adapts from minimalist Clean SaaS to frosted Glass, Clay, and Brutal.
                    </p>
                  </div>
                  <div className="collage-hero-preview">
                    <div className="og-bento collage-mini-board">
                      <article className="og-card og-spotlight collage-mini-col">
                        <span className="og-badge og-badge--accent">Backlog · 3</span>
                        <p className="collage-mini-item">Token contract v1.0</p>
                        <p className="collage-mini-sub">420 contrast pairs verified</p>
                      </article>
                      <article className="og-card og-spotlight collage-mini-col">
                        <span className="og-badge og-badge--warning">In Review · 2</span>
                        <p className="collage-mini-item">&lt;OgDialog /&gt; focus trap</p>
                        <p className="collage-mini-sub">Keyboard APG compliant</p>
                      </article>
                      <article className="og-card og-spotlight collage-mini-col">
                        <span className="og-badge og-badge--success">Shipped · 50</span>
                        <p className="collage-mini-item">Five framework docs</p>
                        <p className="collage-mini-sub">React · Next · Vue · Angular</p>
                      </article>
                    </div>
                  </div>
                </article>
              </div>
              <div className="collage__auth og-live" data-og-theme="clean" data-og-mode="light" data-gsap="reveal" style={{ ['--og-accent' as string]: '#18181b', ['--og-accent-contrast' as string]: '#ffffff' }}>
                <article className="og-card collage-card collage-auth">
                  <div className="collage-auth__brand">
                    <OgBrandMark size={20} />
                    <span>Studio Kit</span>
                  </div>
                  <h3>Sign up for an account</h3>
                  <div className="collage-auth__fields">
                    <div className="collage-field">
                      <span className="og-label">Full name</span>
                      <div className="og-input collage-faux-input">Alex Rivera</div>
                    </div>
                    <div className="collage-field">
                      <span className="og-label">Email address</span>
                      <div className="og-input collage-faux-input">alex@northwind.co</div>
                    </div>
                    <div className="collage-field">
                      <span className="og-label">Password</span>
                      <div className="og-input collage-faux-input">••••••••••••</div>
                    </div>
                  </div>
                  <span className="og-button og-button--primary collage-auth__btn">Create Account</span>
                  <p className="collage-auth__or">Or continue with</p>
                  <span className="og-button collage-auth__btn">GitHub</span>
                </article>
              </div>
              <div className="collage__edge og-live" data-og-theme="clean" data-og-mode="light" data-gsap="reveal">
                <article className="og-card collage-card collage-edge">
                  <h3>Theme switching at the edge</h3>
                  <p className="og-card__description">
                    Zero flash of unstyled tokens. Switch between light and dark modes with one HTML attribute.
                  </p>
                  <svg className="collage-globe" viewBox="0 0 220 120" fill="none" aria-hidden="true">
                    <circle cx="130" cy="115" r="90" fill="#09090b" />
                    <ellipse cx="130" cy="115" rx="90" ry="34" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                    <ellipse cx="130" cy="115" rx="48" ry="90" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                    <path d="M52 84 C 95 54, 158 58, 196 92" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 4" />
                    <circle cx="98" cy="64" r="3" fill="#ffffff" />
                    <circle cx="164" cy="70" r="3" fill="#34d399" />
                  </svg>
                </article>
              </div>
              <div className="collage__dark-mid og-live" data-og-theme="aurora" data-og-mode="dark" data-gsap="reveal">
                <article className="og-card collage-card">
                  <h3>Verified everywhere</h3>
                  <p className="og-card__description">420 foreground pairs checked per release.</p>
                  <div className="og-bento mo-mini">
                    <article className="og-card og-bento__item og-bento__item--wide og-spotlight og-card--tint-1">
                      <h4 className="og-card__title">7 Themes</h4>
                      <span className="mo-mini__sub">Light &amp; Dark</span>
                    </article>
                    <article className="og-card og-bento__item og-spotlight og-card--tint-3">
                      <h4 className="og-card__title">AA</h4>
                      <span className="mo-mini__sub">420 pairs</span>
                    </article>
                    <article className="og-card og-bento__item og-spotlight og-card--tint-4">
                      <h4 className="og-card__title">3 KB</h4>
                      <span className="mo-mini__sub">gzip JS</span>
                    </article>
                  </div>
                </article>
              </div>
              <div className="collage__ticker og-live" data-og-theme="glass" data-og-mode="dark" data-gsap="reveal">
                <article className="og-card og-spotlight collage-card collage-ticker-card">
                  <div className="collage-ticker-head">
                    <span className="og-card__description">Tokens served monthly</span>
                    <span className="og-badge og-badge--success">+24.8%</span>
                  </div>
                  <span className="og-ticker mo-big" data-og-ticker>
                    $48,920
                  </span>
                  <p className="og-card__description">Hover to replay counter &middot; 60fps tabular numerals</p>
                </article>
              </div>
              <div className="collage__kbd og-live" data-og-theme="clean" data-og-mode="light" data-gsap="reveal">
                <article className="og-card collage-card">
                  <h3>Keyboard-first primitives</h3>
                  <p className="og-card__description">APG shortcuts and focus management out of the box.</p>
                  <div className="collage-kbd-list">
                    <div className="collage-kbd-row">
                      <span>Command search</span>
                      <span className="collage-kbd-keys">
                        <kbd className="og-kbd">⌘</kbd>
                        <kbd className="og-kbd">K</kbd>
                      </span>
                    </div>
                    <div className="collage-kbd-row">
                      <span>Navigate tabs</span>
                      <span className="collage-kbd-keys">
                        <kbd className="og-kbd">←</kbd>
                        <kbd className="og-kbd">→</kbd>
                      </span>
                    </div>
                    <div className="collage-kbd-row">
                      <span>Close overlays</span>
                      <kbd className="og-kbd">Esc</kbd>
                    </div>
                  </div>
                </article>
              </div>
              <div className="collage__wide-light og-live" data-og-theme="clean" data-og-mode="light" data-gsap="reveal" style={{ ['--og-accent' as string]: '#18181b', ['--og-accent-contrast' as string]: '#ffffff' }}>
                <article className="og-card collage-card collage-editorial">
                  <div className="collage-editorial__nav">
                    <strong>Studio Craft</strong>
                    <span>Components · Tokens · Themes</span>
                  </div>
                  <div className="collage-editorial__banner">
                    <div>
                      <h3>Zero CSS rewrites at your fingertips</h3>
                      <p className="og-card__description">
                        Adopt Clean, Glass, Liquid Glass, Neumorphism, Clay, Brutal, or Aurora with one attribute.
                      </p>
                      <span className="og-button og-button--primary og-button--sm">Browse components</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="h-section" id="install" data-gsap="band" aria-labelledby="install-h">
          <div className="h-wrap">
            <div className="h-sec-head" data-gsap="reveal">
              <div className="h-sec-head__copy">
                <p className="h-eyebrow">Quick Setup</p>
                <h2 id="install-h">Install OG UI in three steps</h2>
                <p>Copy standalone component files with the CLI, use the shadcn registry, or install via npm.</p>
              </div>
            </div>

            <div
              className="install-live og-live"
              data-og-theme="clean"
              data-og-mode="dark"
              style={{ ['--og-accent' as string]: '#fafafa', ['--og-accent-contrast' as string]: '#09090b' }}
            >
              <ol className="og-timeline og-timeline--horizontal install-timeline" data-og-timeline-auto="2600">
                <li className="og-timeline__item" aria-current="step" data-gsap="reveal">
                  <span className="og-timeline__marker" aria-hidden="true" />
                  <span className="og-timeline__time">Step 01</span>
                  <div className="og-timeline__content">
                    <article className="og-card install-step-card">
                      <h3 className="og-timeline__title">Initialize base tokens</h3>
                      <p className="og-timeline__body">
                        Writes the default Clean theme, density variables, and base reset.
                      </p>
                      <div className="install-code">
                        <div className="install-code__bar">
                          <span>CLI</span>
                          <CopyButton text="npx @og-ui/cli init" className="hw-pill" />
                        </div>
                        <pre className="code-panel">
                          <code translate="no">npx @og-ui/cli init</code>
                        </pre>
                      </div>
                    </article>
                  </div>
                </li>

                <li className="og-timeline__item" data-gsap="reveal">
                  <span className="og-timeline__marker" aria-hidden="true" />
                  <span className="og-timeline__time">Step 02</span>
                  <div className="og-timeline__content">
                    <article className="og-card install-step-card">
                      <h3 className="og-timeline__title">Add individual components</h3>
                      <p className="og-timeline__body">
                        Copy CSS primitives or standalone React <code translate="no">og-*.tsx</code> components.
                      </p>
                      <div className="install-code">
                        <div className="install-code__bar">
                          <span>React · CSS</span>
                          <CopyButton text={'npx @og-ui/cli add button --react'} className="hw-pill" />
                        </div>
                        <pre className="code-panel">
                          <code translate="no">{'npx @og-ui/cli add button dialog\nnpx @og-ui/cli add button --react'}</code>
                        </pre>
                      </div>
                    </article>
                  </div>
                </li>

                <li className="og-timeline__item" data-gsap="reveal">
                  <span className="og-timeline__marker" aria-hidden="true" />
                  <span className="og-timeline__time">Step 03</span>
                  <div className="og-timeline__content">
                    <article className="og-card install-step-card">
                      <h3 className="og-timeline__title">Set your theme attribute</h3>
                      <p className="og-timeline__body">
                        Apply on <code translate="no">&lt;html&gt;</code> or scope to any container.
                      </p>
                      <div className="install-code">
                        <div className="install-code__bar">
                          <span>HTML</span>
                          <CopyButton text={'<html data-og-theme="glass" data-og-mode="dark">'} className="hw-pill" />
                        </div>
                        <pre className="code-panel">
                          <code translate="no">{'<html\n  data-og-theme="glass"\n  data-og-mode="dark">'}</code>
                        </pre>
                      </div>
                    </article>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="h-section h-section--mcp" id="agents" data-gsap="band" aria-labelledby="agents-h">
          <div className="h-wrap mcp-grid">
            <div className="mcp-copy" data-gsap="reveal">
              <div className="mcp-eyebrow">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 11.5L11.5 5M5 5l6.5 6.5M2.5 8h2M11.5 8h2M8 2.5v2M8 11.5v2" />
                </svg>
                <span>MCP</span>
                <span className="mcp-eyebrow__pill">Works with any agent</span>
              </div>

              <h2 id="agents-h">
                Tell your agent to
                <br />
                build the website.
              </h2>

              <p>
                Connect Claude Code, Codex, Gemini CLI, Cursor, or any MCP agent once. Then ask for any layout and get
                real OG UI components in your repo, not a guess at it.
              </p>

              <div className="mcp-copy__actions">
                <a className="h-btn h-btn--primary" href="/docs/cli/#mcp-server">
                  Connect your agent
                </a>
              </div>
            </div>

            <div className="mcp-orbit" data-gsap="reveal" aria-label="Supported MCP coding agents">
              <div className="mcp-orbit__center">
                <p className="mcp-orbit__sub">It builds with</p>
                <p className="mcp-orbit__num">{count}+ components</p>
                <p className="mcp-orbit__meta">7 themes · 105 registry items</p>
              </div>

              {agentLogos.map((a) => (
                <div key={a.name} className={`mcp-node mcp-node--${a.pos}`} title={a.name}>
                  <img
                    src={`/assets/icons/${a.icon}`}
                    alt={a.name}
                    width={24}
                    height={24}
                    loading="lazy"
                    className={a.ink ? 'is-ink' : undefined}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="h-section h-section--alt" id="faq" data-gsap="band" aria-labelledby="faq-h">
          <div className="h-wrap faq-center">
            <div className="faq-center__head" data-gsap="reveal">
              <p className="h-eyebrow">FAQ</p>
              <h2 id="faq-h">Common questions</h2>
              <p>Everything about the theme contract, multi-framework support, and accessibility guarantees.</p>
            </div>

            <div className="faq-list" data-gsap="reveal">
              {faq.map(([q, a], idx) => (
                <details key={q} className="faq-item" open={idx === 0}>
                  <summary>{q}</summary>
                  <div className="faq-item__body">{a}</div>
                </details>
              ))}
            </div>

            <p className="faq-center__foot">
              <a className="h-link" href="/docs/theming/">
                Read the theming guide
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="h-footer">
        <div className="h-wrap">
          <div className="h-footer__cta">
            <div>
              <h2>Start building with OG UI</h2>
              <p>Run <code translate="no">npx @og-ui/cli init</code> and ship seven themes from one codebase.</p>
            </div>
            <a className="h-btn h-btn--primary" href="/docs/installation/">
              Install OG UI
            </a>
          </div>

          <div className="h-footer__cols">
            <div>
              <a className="h-logo" href="/" translate="no">
                <OgBrandMark size={26} />
                <span className="h-logo__word">
                  OG <span>UI</span>
                </span>
              </a>
              <p style={{ margin: '0.75rem 0 0', color: 'var(--h-muted)', fontSize: '0.875rem', maxWidth: '28ch' }}>
                One component library, seven design themes. Built for modern web apps and coding agents.
              </p>
            </div>

            <div className="h-footer__col">
              <h3>Docs</h3>
              <ul>
                <li><a href="/docs/installation/">Installation</a></li>
                <li><a href="/docs/cli/#mcp-server">CLI &amp; MCP</a></li>
                <li><a href="/docs/theming/">Theming</a></li>
                <li><a href="/docs/theming/contract/">Theme contract</a></li>
              </ul>
            </div>

            <div className="h-footer__col">
              <h3>Components</h3>
              <ul>
                <li><a href="/docs/components/button/">Button</a></li>
                <li><a href="/docs/components/dialog/">Dialog</a></li>
                <li><a href="/docs/components/bento/">Bento grid</a></li>
              </ul>
            </div>

            <div className="h-footer__col">
              <h3>Agents</h3>
              <ul>
                <li><a href="/docs/cli/#mcp-server">Connect MCP</a></li>
                <li><a href="/llms.txt">llms.txt</a></li>
                <li><a href="/llms-full.txt">llms-full.txt</a></li>
                <li><a href="/r/index.json">Registry</a></li>
              </ul>
            </div>

            <div className="h-footer__col">
              <h3>Sections</h3>
              <ul>
                <li><a href="#components">Components</a></li>
                <li><a href="#themes">Themes</a></li>
                <li><a href="#frameworks">Frameworks</a></li>
              </ul>
            </div>
          </div>

          <div className="h-footer__legal">
            <span>&copy; 2026 OG UI · MIT licence</span>
            <span>
              Built by{' '}
              <a href="https://about.ogom.in/" target="_blank" rel="noopener noreferrer author">
                Omkar Lande
              </a>{' '}
              · Powered by{' '}
              <a href="https://veronica.ogom.in/" target="_blank" rel="noopener noreferrer">
                Veronica
              </a>{' '}
              · Designed by{' '}
              <a href="https://ui.ogom.in/" target="_blank" rel="noopener noreferrer">
                OG UI
              </a>
            </span>
            <span>Product names and logos are trademarks of their respective owners.</span>
          </div>
        </div>
      </footer>

      <OgInit />
    </HomeMotion>
  );
}
