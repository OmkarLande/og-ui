'use client';

import { useEffect, useRef, useState } from 'react';
import { OgBrandMark } from './brand-mark';
import { ModeSwitch } from './site-mode';

export function HomeNav() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    else if (!open && el.open) el.close();
  }, [open]);

  return (
    <>
      <header className="h-nav">
        <div className="h-wrap h-nav__row">
          <a
            className="h-logo"
            href="/"
            translate="no"
            onClick={(e) => {
              if (window.location.pathname === '/') {
                e.preventDefault();
                const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
                window.scrollTo({ top: 0, behavior });
                if (window.location.hash) {
                  window.history.replaceState(null, '', window.location.pathname + window.location.search);
                }
              }
            }}
          >
            <OgBrandMark size={26} />
            <span className="h-logo__word">
              OG <span>UI</span>
            </span>
          </a>

          <nav className="h-nav__links" aria-label="Main">
            <a href="/docs/components/">Components</a>
            <a href="#themes">Themes</a>
            <a href="#frameworks">Frameworks</a>
            <a href="/docs/cli/#mcp-server">Agents</a>
            <a href="/docs/installation/">Docs</a>
          </nav>

          <div className="h-nav__actions">
            <a className="h-nav__doclink" href="/docs/components/">
              Components
            </a>
            <a className="h-btn h-btn--primary h-btn--sm" href="/docs/installation/">
              Install OG UI
            </a>
            <ModeSwitch />
            <button
              type="button"
              className="h-nav__toggle"
              aria-label="Open navigation menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <path d="M2.5 5h13M2.5 9h13M2.5 13h13" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        className="og-dialog og-drawer h-drawer"
        aria-label="Mobile navigation"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
      >
        <div className="og-dialog__header">
          <h2 className="og-dialog__title" translate="no">
            OG UI
          </h2>
          <button
            type="button"
            className="og-dialog__close"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
          />
        </div>
        <nav className="og-dialog__body h-drawer__links" aria-label="Mobile navigation links">
          <a href="/docs/components/" onClick={() => setOpen(false)}>Components</a>
          <a href="#themes" onClick={() => setOpen(false)}>Themes</a>
          <a href="#frameworks" onClick={() => setOpen(false)}>Frameworks</a>
          <a href="/docs/cli/#mcp-server" onClick={() => setOpen(false)}>Agents</a>
          <a href="/docs/installation/" onClick={() => setOpen(false)}>Installation</a>
        </nav>
      </dialog>
    </>
  );
}
