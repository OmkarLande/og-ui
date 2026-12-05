import Link from 'next/link';
import { AllThemes } from '../components/all-themes';
import { CodeBlock } from '../components/code-block';
import { Preview } from '../components/preview';
import { ThemeBar } from '../components/theme-bar';
import { components } from '../lib/components';

// The hero's live product: a small invoicing app made only of OG UI classes.
const showcase = `
<div class="sc">
  <article class="og-card sc-main">
    <header class="og-card__header sc-head">
      <div><h3 class="og-card__title">Invoices</h3><p class="og-card__description">December · 3 waiting</p></div>
      <button class="og-button og-button--primary og-button--sm">New invoice</button>
    </header>
    <div class="og-tabs" data-og-tabs>
      <div class="og-tabs__list" role="tablist" aria-label="Invoice filter">
        <button class="og-tabs__tab" role="tab" aria-selected="true" aria-controls="sc-all" id="sc-all-t">All</button>
        <button class="og-tabs__tab" role="tab" aria-selected="false" aria-controls="sc-due" id="sc-due-t" tabindex="-1">Due</button>
      </div>
      <div class="og-tabs__panel" role="tabpanel" id="sc-all" aria-labelledby="sc-all-t">
        <div class="og-table-wrap"><table class="og-table">
          <thead><tr><th>Client</th><th>Status</th><th class="og-table__num">Amount</th></tr></thead>
          <tbody>
            <tr><td><span class="sc-who"><span class="og-avatar og-avatar--sm og-avatar--1" role="img" aria-label="Acme Ltd">AL</span>Acme Ltd</span></td><td><span class="og-badge og-badge--warning">Pending</span></td><td class="og-table__num">₹4,200</td></tr>
            <tr><td><span class="sc-who"><span class="og-avatar og-avatar--sm og-avatar--3" role="img" aria-label="Northwind">NW</span>Northwind</span></td><td><span class="og-badge og-badge--success">Paid</span></td><td class="og-table__num">₹12,800</td></tr>
            <tr><td><span class="sc-who"><span class="og-avatar og-avatar--sm og-avatar--2" role="img" aria-label="Globex">GX</span>Globex</span></td><td><span class="og-badge og-badge--danger">Overdue</span></td><td class="og-table__num">₹2,150</td></tr>
          </tbody>
        </table></div>
      </div>
      <div class="og-tabs__panel" role="tabpanel" id="sc-due" aria-labelledby="sc-due-t" hidden>Globex is 9 days late. A reminder goes out tomorrow.</div>
    </div>
  </article>
  <div class="sc-side">
    <article class="og-card">
      <h3 class="og-card__title">Reminders</h3>
      <label class="og-check"><input type="checkbox" role="switch" class="og-switch" checked /> Email clients</label>
      <label class="og-field"><span class="og-label">Days after due date</span><input type="range" class="og-slider" min="1" max="30" value="7" /></label>
    </article>
    <div class="og-alert og-alert--success" role="status"><p class="og-alert__title">₹12,800 received</p><p class="og-alert__description">Northwind paid invoice #1041.</p></div>
  </div>
</div>`;

const strip = `<div style="display:flex;flex-wrap:wrap;gap:.5rem;align-items:center">
<button class="og-button og-button--primary og-button--sm">Send</button>
<button class="og-button og-button--sm">Edit</button>
<span class="og-badge og-badge--success">Paid</span>
<input type="checkbox" role="switch" class="og-switch" checked aria-label="Reminders" />
</div>`;

export default function Home() {
  return (
    <main className="d-home">
      <section className="d-hero">
        <div className="d-wrap d-hero__grid">
          <div className="d-hero__copy" data-enter>
            <p className="d-eyebrow">Open source · MIT</p>
            <h1>UI components for the web, in seven design themes</h1>
            <p className="d-lead">
              {components.length} components that switch between clean, glass, liquid glass, neumorphism, clay, brutal and aurora with
              one attribute. Light and dark, any accent colour, WCAG 2.2 AA in every theme.
            </p>
            <div className="d-actions">
              <Link className="d-btn d-btn--primary" href="/docs/installation/">
                Install OG UI
              </Link>
              <Link className="d-btn" href="/docs/components/button/">
                Browse components
              </Link>
            </div>
          </div>
          <div className="d-hero__stage" data-enter style={{ animationDelay: '120ms' }}>
            <ThemeBar />
            <Preview html={showcase} className="d-preview d-preview--stage" />
          </div>
        </div>
      </section>

      <section className="d-band">
        <div className="d-wrap">
          <h2>One markup, seven themes</h2>
          <p className="d-lead">
            The same buttons, badge and switch below, with no code changed. Every theme fills one contract of colour roles,
            surfaces and motion, so you swap the look with <code>data-og-theme</code>.
          </p>
          <AllThemes html={strip} />
        </div>
      </section>

      <section className="d-band">
        <div className="d-wrap d-split">
          <div>
            <h2>Copy it into your project</h2>
            <p className="d-lead">
              The CLI copies CSS, and React source if you want it, into your code, like shadcn/ui. Plain CSS classes and a 3 KB script:
              nothing to configure.
            </p>
            <Link className="d-link" href="/docs/installation/">
              All the ways to install
            </Link>
          </div>
          <CodeBlock
            lang="bash"
            code={`npx @og-ui/cli init --theme glass\nnpx @og-ui/cli add button dialog tabs\nnpx @og-ui/cli add menu --react`}
          />
        </div>
      </section>

      <section className="d-band">
        <div className="d-wrap d-split">
          <div>
            <h2>Readable by coding agents</h2>
            <p className="d-lead">
              Every component is in a shadcn-compatible registry, an MCP server and an agent skill let assistants look up and add
              components, and the whole documentation is one text file an agent can read before it writes UI.
            </p>
          </div>
          <ul className="d-facts">
            <li>
              <a href="/llms.txt">/llms.txt</a> index for agents
            </li>
            <li>
              <a href="/llms-full.txt">/llms-full.txt</a> every component, its markup and keyboard notes
            </li>
            <li>
              <a href="/r/index.json">/r/index.json</a> registry for <code>npx shadcn add</code>
            </li>
            <li>
              <code>npx -y @og-ui/mcp</code> MCP server: look up and add components
            </li>
            <li>
              <code>skills/og-ui</code> agent skill for the classes and the theme contract
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
