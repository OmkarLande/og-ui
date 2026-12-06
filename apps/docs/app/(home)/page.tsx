import { themes } from '@og-ui/tokens';
import { HomeFrame } from '../../components/home-frame';
import { OgInit } from '../../components/og-init';
import { components } from '../../lib/components';
import { agents } from '../../lib/agents';
import { CopyButton } from '../../components/code-block';

/*
  type: software (a UI component library for web developers)
  deal: hero collage, nav nav-split, close close-word, footer footer-statement, rhythm surface-pairs,
        buttons arrow, mark stack, ground sand, palette forest-pale-lime, type instrument, radius sharp
  effect: grain-gradient in the hero frame · moment: counter-rolls in #themes
*/

const count = components.length;
const isNew = new Set(['marquee', 'ticker', 'spotlight', 'beam', 'bento', 'kbd']);

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

// The hero's window: the invoices screen of a small app, made only of OG UI classes.
const invoices = `
<div class="hw-screen">
  <header class="hw-head">
    <div><h3 class="og-card__title">Invoices</h3><p class="og-card__description">December · 3 waiting</p></div>
    <span class="og-button og-button--primary og-button--sm">New invoice</span>
  </header>
  <div class="og-table-wrap"><table class="og-table">
    <thead><tr><th>Client</th><th>Status</th><th class="og-table__num">Amount</th></tr></thead>
    <tbody>
      <tr><td><span class="hw-who"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-1.jpg" alt="Pellwick Studio" /></span>Pellwick Studio</span></td><td><span class="og-badge og-badge--warning">Pending</span></td><td class="og-table__num">₹4,200</td></tr>
      <tr><td><span class="hw-who"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-2.jpg" alt="Tarrow & Co" /></span>Tarrow & Co</span></td><td><span class="og-badge og-badge--success">Paid</span></td><td class="og-table__num">₹12,800</td></tr>
      <tr><td><span class="hw-who"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-3.jpg" alt="Brindle Labs" /></span>Brindle Labs</span></td><td><span class="og-badge og-badge--danger">Overdue</span></td><td class="og-table__num">₹2,150</td></tr>
      <tr><td><span class="hw-who"><span class="og-avatar og-avatar--sm"><img src="/images/avatar-4.jpg" alt="Quillon" /></span>Quillon</span></td><td><span class="og-badge og-badge--accent">Draft</span></td><td class="og-table__num">₹62,000</td></tr>
      <tr><td><span class="hw-who"><span class="og-avatar og-avatar--sm og-avatar--5">MA</span>Marsdon</span></td><td><span class="og-badge og-badge--success">Paid</span></td><td class="og-table__num">₹8,450</td></tr>
    </tbody>
  </table></div>
</div>`;

// The app frame's open pane: a settings screen, live and themeable.
const settings = `
<div class="app-open__grid">
  <div class="set-form">
    <header class="og-card__header"><h3 class="og-card__title">Team settings</h3><p class="og-card__description">Tarrow &amp; Co · 8 members</p></header>
    <label class="og-field"><span class="og-label">Workspace name</span><input class="og-input" value="Tarrow design" /></label>
    <label class="og-field"><span class="og-label">Plan</span><span class="og-select"><select><option>Free</option><option selected>Team</option><option>Business</option></select></span></label>
    <label class="og-check"><input type="checkbox" role="switch" class="og-switch" checked /> Weekly email report</label>
    <label class="og-field"><span class="og-label">Seats</span><input type="range" class="og-slider" min="1" max="20" value="8" /></label>
    <div class="og-card__footer"><button class="og-button og-button--primary">Save changes</button></div>
  </div>
  <div class="set-side">
    <div class="og-alert og-alert--success" role="status"><p class="og-alert__title">Invoice #1041 paid</p><p class="og-alert__description">₹12,800 from Tarrow &amp; Co.</p></div>
    <div class="set-usage">
      <p class="og-label">Storage</p>
      <progress class="og-progress" value="62" max="100" aria-label="Storage used">62%</progress>
      <p class="og-card__description">6.2 GB of 10 GB used</p>
    </div>
  </div>
</div>`;

const strip = `<div class="strip">
<span class="og-button og-button--primary og-button--sm">Send</span>
<span class="og-button og-button--sm">Edit</span>
<span class="og-badge og-badge--success">Paid</span>
<span class="og-switch-demo"><input type="checkbox" role="switch" class="og-switch" checked tabindex="-1" aria-hidden="true" /></span>
</div>`;


const frameworks: [string, string][] = [
  ['react', 'React'],
  ['nextjs', 'Next.js'],
  ['vue', 'Vue'],
  ['angular', 'Angular'],
  ['svelte', 'Svelte'],
  ['astro', 'Astro'],
];

const hub = JSON.stringify({
  layout: 'hub',
  alt: 'OG UI connects to Claude Code, Codex, Gemini, Cursor, VS Code with Copilot, Windsurf and any MCP client.',
  pulse: 'none',
  center: { label: 'OG UI', icon: 'ui:layers' },
  spokes: [
    { label: 'Claude Code', icon: 'claude-code' },
    { label: 'Codex', icon: 'openai' },
    { label: 'Gemini', icon: 'gemini' },
    { label: 'Cursor', icon: 'cursor' },
    { label: 'VS Code', icon: 'visual-studio-code' },
    { label: 'Windsurf', icon: 'si:windsurf' },
  ],
});

const faq: [string, string][] = [
  ['Does the library need Tailwind or a build step?', 'No. OG UI is plain CSS classes and one optional 3 KB script. Load two stylesheets from npm or a CDN and write the markup.'],
  ['Do the components work without React?', 'Yes. Vue, Angular, Svelte, Astro and plain HTML use the same markup. React also gets typed wrappers in @og-ui/react.'],
  ['How do I give the components my brand colour?', 'Set --og-accent on <html> or any element. Every theme uses it for buttons, links, focus rings and the motion components.'],
  ['Can I write my own theme for the library?', 'Yes. A theme is one TypeScript file that fills the theme contract. The contract is frozen at v1.0, so your theme keeps working through every 1.x release.'],
  ['How accessible are the components?', 'Every theme passes WCAG 2.2 AA contrast, axe and keyboard tests in light and dark. The automated tests run in Chromium only; screen readers are checked by hand before a release.'],
];

export default function Home() {
  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#components">Components</a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#themes">Themes</a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#install">Install</a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#agents">Agents</a>
            </div>
          </nav>
          <a className="nav__logo" href="#top">
            <span className="mark" data-mark="stack" aria-hidden="true" />
            OG UI
          </a>
          <div className="nav__actions">
            <a className="nav__link" href="/docs/components/button/">
              Docs
            </a>
            <a className="btn btn--primary" href="/docs/installation/">
              Install OG UI
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">UI components for web apps, in seven themes</h1>
                <p className="hero__lead">
                  {count} components as plain CSS classes, with React wrappers and a 3 KB script. One attribute changes the look of every
                  one: clean, glass, clay, brutal and three more.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="/docs/installation/">
                    Install OG UI{arrow}
                  </a>
                  <a className="btn btn--secondary" href="#components">
                    See all {count} components
                  </a>
                </div>
                <p className="hero__proof">MIT licence. WCAG 2.2 AA contrast in every theme, light and dark.</p>
              </div>
              <div
                className="hero__art span-6 start-7"
                data-fx="grain-gradient"
                data-fx-seed="7"
                role="img"
                aria-label="An invoices screen built from OG UI components in the Clean theme, and a note that switching to Glass restyled all of them"
              >
                <div className="ly-piece ly-piece--main hw og-live" data-og-theme="clean" data-og-mode="light" aria-hidden="true">
                  <div className="hw__bar">
                    <span className="hw__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>Invoices · data-og-theme=&quot;clean&quot;</span>
                  </div>
                  <div className="hw__body" dangerouslySetInnerHTML={{ __html: invoices }} />
                </div>
                <div className="ly-piece og-card hw-note" data-og-theme="glass" data-og-mode="light" aria-hidden="true" data-ly-steps="700">
                  <div className="hw-note__row">
                    <h3 className="og-card__title">Theme set to Glass</h3>
                    <span className="og-badge og-badge--success" data-step data-step-at="4">
                      Done
                    </span>
                  </div>
                  <p className="hw-note__line" data-step>
                    <i>✓</i>
                    <span>
                      <b>1 attribute</b> changed on html
                    </span>
                  </p>
                  <p className="hw-note__line" data-step>
                    <i>✓</i>
                    <span>
                      <b>{count} components</b> restyled
                    </span>
                  </p>
                  <p className="hw-note__line" data-step>
                    <i>✓</i>
                    <span>
                      <b>0 lines</b> of CSS written
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="components" aria-labelledby="components-h">
          <div className="wrap fill-col">
            <div className="grid">
              <h2 className="span-5" id="components-h">
                Every component, live in seven themes
              </h2>
              <div className="span-6 start-7 stack-4">
                <p className="t-lead">
                  Pick a theme above the screen on the right: it is the shipped CSS, not a picture. Each name opens its markup, React usage
                  and keyboard notes.
                </p>
                <a className="link" href="/docs/components/button/">
                  Read the component docs
                </a>
              </div>
            </div>
            <div className="app fill" data-ui="">
              <div className="app__pane app__pane--list">
                <div className="app-list__head">
                  <span>Components</span>
                  <span>{count}</span>
                </div>
                <ul className="app-list">
                  {components.slice(0, 14).map((c) => (
                    <li key={c.slug}>
                      <a href={`/docs/components/${c.slug}/`}>
                        <b>{c.title}</b>
                        <small>{c.group}</small>
                        <span className={isNew.has(c.slug) ? 'chip chip--new' : 'chip'}>{isNew.has(c.slug) ? 'New' : 'Stable'}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <HomeFrame html={settings} />
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="themes" aria-labelledby="themes-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="themes-h">
                Seven themes for every OG UI component. <span className="muted">One markup, one attribute.</span>
              </h2>
            </div>
            <div className="grid themes">
              {themes.map((t) => (
                <div key={t.name} className="theme-tile span-3">
                  <p className="theme-tile__name">{t.label}</p>
                  <div
                    className="theme-tile__frame og-live"
                    data-og-theme={t.name}
                    data-og-mode="light"
                    dangerouslySetInnerHTML={{ __html: strip }}
                  />
                </div>
              ))}
              <div className="theme-tile span-3">
                <p className="theme-tile__name">Clean with your accent</p>
                <div
                  className="theme-tile__frame og-live"
                  data-og-theme="clean"
                  data-og-mode="dark"
                  style={{ ['--og-accent' as string]: '#38bdf8', ['--og-accent-contrast' as string]: '#062033' }}
                  dangerouslySetInnerHTML={{ __html: strip }}
                />
              </div>
            </div>
            <div className="grid figures" data-moment="counter-rolls">
              <div className="span-3">
                <p className="t-stat">7</p>
                <p className="t-small muted">themes, each with a light and a dark mode</p>
              </div>
              <div className="span-3">
                <p className="t-stat">{count}</p>
                <p className="t-small muted">components in CSS, React and the registry</p>
              </div>
              <div className="span-3">
                <p className="t-stat">392</p>
                <p className="t-small muted">colour pairs checked for WCAG 2.2 AA</p>
              </div>
              <div className="span-3">
                <p className="t-stat">3 KB</p>
                <p className="t-small muted">of script, gzipped; the rest is CSS</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="motion" aria-labelledby="motion-h">
          <div className="wrap">
            <div className="section-head--split">
              <h2 id="motion-h">Motion components that follow the theme</h2>
              <button className="btn btn--secondary" type="button" data-og-pause="motion" aria-pressed="false">
                Pause the motion
              </button>
            </div>
            <div className="grid">
              <article className="card card--row card--open span-6 m-nolift">
                <h3>Spotlight component follows the pointer</h3>
                <p>Spotlight and shine take the theme&apos;s accent. Move the pointer over the cards.</p>
                <div className="panel og-live" data-ui="" data-og-theme="clean" data-og-mode="dark">
                  <div className="mo-stage">
                    <div className="og-bento mo-pair">
                      <article className="og-card og-bento__item og-spotlight">
                        <h4 className="og-card__title">Seven themes</h4>
                        <p className="og-card__description">One attribute switches every component.</p>
                      </article>
                      <article className="og-card og-bento__item og-spotlight">
                        <h4 className="og-card__title">Any accent</h4>
                        <p className="og-card__description">Set --og-accent and the light follows.</p>
                      </article>
                    </div>
                  </div>
                </div>
              </article>
              <article className="card card--row card--open span-6 m-nolift">
                <h3>Border beam component marks one card</h3>
                <p>For the plan or feature you want noticed.</p>
                <div className="panel og-live" data-ui="" data-og-theme="clean" data-og-mode="light">
                  <div className="mo-stage">
                    <article className="og-card og-beam">
                      <h4 className="og-card__title">Team</h4>
                      <p className="og-card__description">₹2,400 a month for 10 seats</p>
                      <span className="og-button og-button--primary og-button--sm og-button--shine">Choose Team</span>
                    </article>
                  </div>
                </div>
              </article>
            </div>
            <div className="grid" style={{ marginTop: 'var(--s-5)' }}>
              <article className="card card--row card--open span-6 m-nolift">
                <h3>Bento grid component lays out tiles</h3>
                <p>Wide, tall and large tiles on four columns; one column on a phone.</p>
                <div className="panel og-live" data-ui="" data-og-theme="brutal" data-og-mode="light">
                  <div className="mo-stage">
                    <div className="og-bento mo-mini">
                      <article className="og-card og-bento__item og-bento__item--wide og-card--tint-1">
                        <h4 className="og-card__title">Themes</h4>
                      </article>
                      <article className="og-card og-bento__item og-card--tint-3">
                        <h4 className="og-card__title">AA</h4>
                      </article>
                      <article className="og-card og-bento__item og-card--tint-4">
                        <h4 className="og-card__title">3 KB</h4>
                      </article>
                    </div>
                  </div>
                </div>
              </article>
              <article className="card card--row card--open span-6 m-nolift">
                <h3>Number ticker component counts once</h3>
                <p>The real number is in the markup, for screen readers too.</p>
                <div className="panel og-live" data-ui="" data-og-theme="glass" data-og-mode="light">
                  <div className="mo-stage">
                    <span className="og-ticker mo-big" data-og-ticker>
                      ₹12,800
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="install" aria-labelledby="install-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="install-h">Install OG UI in 3 steps</h2>
              <p>The CLI copies the files into your project, so you own the code. npm and the shadcn CLI work too.</p>
            </div>
            <div className="grid">
              <article className="card card--row card--open span-4 m-nolift">
                <span className="step-num">1</span>
                <h3>Add the library base styles</h3>
                <p>The default theme, density and page styles.</p>
                <div className="panel">
                  <div className="code-panel">npx @og-ui/cli init</div>
                </div>
              </article>
              <article className="card card--row card--open span-4 m-nolift">
                <span className="step-num">2</span>
                <h3>Add the components you use</h3>
                <p>CSS for each one, and React source if you ask.</p>
                <div className="panel">
                  <div className="code-panel">
                    {'npx @og-ui/cli add button dialog\nnpx @og-ui/cli add menu --react'}
                  </div>
                </div>
              </article>
              <article className="card card--row card--open span-4 m-nolift">
                <span className="step-num">3</span>
                <h3>Set the component theme on html</h3>
                <p>One attribute on html, or on any section.</p>
                <div className="panel">
                  <div className="code-panel">{'<html\n  data-og-theme="glass"\n  data-og-mode="dark">'}</div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="agents" aria-labelledby="agents-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5">
                <h2 id="agents-h">A component library coding agents can read</h2>
                <p className="t-lead" style={{ marginTop: 'var(--s-5)' }}>
                  Claude Code, Codex, Gemini CLI, Cursor, Copilot and Windsurf get the OG UI tools through MCP and learn the classes from
                  the skill. ChatGPT, Gemini and Claude.ai read the docs as one text file. Every component is also in a shadcn-compatible
                  registry.
                </p>
                <div className="facts">
                  <p>
                    <code>/llms.txt</code> the docs for agents
                  </p>
                  <p>
                    <code>npx -y @og-ui/mcp</code> an MCP server
                  </p>
                  <p>
                    <code>npx shadcn add</code> any component
                  </p>
                </div>
                <p style={{ marginTop: 'var(--s-6)' }}>
                  <a className="btn btn--primary btn--arrow" href="#connect">
                    Connect your agent
                    {arrow}
                  </a>{' '}
                  <a className="link" href="/llms.txt">
                    Read llms.txt
                  </a>
                </p>
              </div>
              <div className="frame frame--split span-6 start-7" data-visual>
                <div className="dg" data-diagram={hub} data-icon-base="/assets/icons/" data-dg-still />
              </div>
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="connect" aria-labelledby="connect-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="connect-h">Connect OG UI to your coding agent</h2>
              <p>
                The MCP server gives an agent the components; the skill teaches it the classes and themes. Pick your agent, copy one
                command.
              </p>
            </div>
            <div className="tabs agent-tabs" role="tablist" aria-label="Coding agent">
              {agents.map((a, i) => (
                <button
                  key={a.id}
                  type="button"
                  className="tab"
                  role="tab"
                  id={`agent-tab-${a.id}`}
                  aria-controls={`agent-${a.id}`}
                  aria-selected={i === 0}
                >
                  <img src={`/assets/icons/${a.icon}`} alt="" width="16" height="16" className={a.ink ? 'is-ink' : undefined} />
                  {a.name}
                </button>
              ))}
            </div>
            {agents.map((a, i) => (
              <div
                key={a.id}
                className="agent-panel"
                role="tabpanel"
                id={`agent-${a.id}`}
                aria-labelledby={`agent-tab-${a.id}`}
                hidden={i !== 0}
              >
                <p className="agent-note">{a.intro}</p>
                {a.link && (
                  <p className="btn-row">
                    <a className="btn btn--primary btn--arrow" href={a.link.href}>
                      {a.link.label}
                      {arrow}
                    </a>
                  </p>
                )}
                {(() => {
                  const cmd = (c: (typeof a.commands)[number]) => (
                    <div key={c.label} className="agent-cmd">
                      <p className="agent-cmd__label">{c.label}</p>
                      {(c.windows ? [['macOS · Linux', c.code], ['Windows · PowerShell', c.windows]] : [['', c.code]]).map(([os, code]) => (
                        <div key={os} className="agent-cmd__block">
                          <div className="agent-cmd__head">
                            <span>{os}</span>
                            <CopyButton text={code!} className="btn btn--secondary btn--sm" />
                          </div>
                          <pre className="agent-cmd__code">{code}</pre>
                        </div>
                      ))}
                    </div>
                  );
                  // CLI agents: one combined command, or either part alone, switched in place so the height holds.
                  // Commands with no Windows variant sit two to a row; commands that have one switch in place.
                  if (a.commands.every((c) => !c.windows)) return <div className="agent-pair">{a.commands.map(cmd)}</div>;
                  if (a.commands.length < 2) return a.commands.map(cmd);
                  const parts = a.commands.map((c) => c.tab ?? c.label);
                  return (
                    <>
                      <div className="tabs agent-parts" role="tablist" aria-label={`${a.name} install`}>
                        {parts.map((label, j) => (
                          <button
                            key={label}
                            type="button"
                            className="tab"
                            role="tab"
                            id={`${a.id}-part-tab-${j}`}
                            aria-controls={`${a.id}-part-${j}`}
                            aria-selected={j === 0}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                      {a.commands.map((c, j) => (
                        <div key={c.label} role="tabpanel" id={`${a.id}-part-${j}`} aria-labelledby={`${a.id}-part-tab-${j}`} hidden={j !== 0}>
                          {cmd(c)}
                        </div>
                      ))}
                    </>
                  );
                })()}
              </div>
            ))}
            <p className="agent-foot">
              On Windows, agents that start npx themselves need it wrapped in <code>cmd /c</code>, as the Windows commands do. The skill is one file:{' '}
              <a className="link" href="/skills/og-ui/SKILL.md">
                SKILL.md
              </a>
              .
            </p>
          </div>
        </section>

        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 stack-4">
                <h2 id="faq-h">Questions</h2>
                <p>Everything else is in the docs, with the markup for every component.</p>
                <div className="frameworks">
              Works with
              {frameworks.map(([id, name]) => (
                <span key={id}>
                  <img src={`/assets/icons/${id}.svg`} alt="" width="24" height="24" loading="lazy" />
                  {name}
                </span>
              ))}
              <span>Plain HTML</span>
            </div>
                <a className="link" href="/docs/theming/">
                  Read the theming guide
                </a>
              </div>
              <div className="faq span-6 start-7">
                {faq.map(([q, a]) => (
                  <div key={q} className="faq__item">
                    <h3>{q}</h3>
                    <p>{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">Install OG UI in one command</h2>
                <p className="t-lead">npx @og-ui/cli init, then add the components you use.</p>
              </div>
              <a className="btn btn--primary" href="/docs/installation/">
                Install OG UI{arrow}
              </a>
            </div>
            <p className="close__word" aria-hidden="true">
              OG UI
            </p>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">
                  <span className="mark" data-mark="stack" aria-hidden="true" />
                  OG UI
                </a>
                <p className="footer__lede">UI components in seven design themes.</p>
              </div>
              <div className="span-2 footer__col">
                <h3>Docs</h3>
                <ul>
                  <li>
                    <a href="/docs/installation/">Installation</a>
                  </li>
                  <li>
                    <a href="/docs/theming/">Theming</a>
                  </li>
                  <li>
                    <a href="/docs/theming/contract/">Theme contract</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Components</h3>
                <ul>
                  <li>
                    <a href="/docs/components/button/">Button</a>
                  </li>
                  <li>
                    <a href="/docs/components/dialog/">Dialog</a>
                  </li>
                  <li>
                    <a href="/docs/components/marquee/">Marquee</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Agents</h3>
                <ul>
                  <li>
                    <a href="/llms.txt">llms.txt</a>
                  </li>
                  <li>
                    <a href="/llms-full.txt">llms-full.txt</a>
                  </li>
                  <li>
                    <a href="/r/index.json">Registry</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Page</h3>
                <ul>
                  <li>
                    <a href="#components">Components</a>
                  </li>
                  <li>
                    <a href="#themes">Themes</a>
                  </li>
                  <li>
                    <a href="#faq">Questions</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 OG UI · MIT licence · built by Omkar Lande</span>
              <div className="socials" />
              <span>Product names and logos are trademarks of their owners.</span>
            </div>
          </div>
        </div>
      </footer>
      <OgInit />
    </>
  );
}
