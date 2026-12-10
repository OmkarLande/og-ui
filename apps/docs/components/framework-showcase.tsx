'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { FRAMEWORKS, type FrameworkId } from '../lib/frameworks';
import { CodeLines, CopyButton } from './code-block';

gsap.registerPlugin(useGSAP);

const SNIPPETS: Record<FrameworkId, string> = {
  react: `import { OgButton, OgCard, OgBadge } from '@og-ui/react';

export function BillingCard() {
  return (
    <OgCard
      title="Team Workspace"
      description="10 seats · Unlimited theme switching"
      footer={
        <>
          <OgBadge variant="success">Active</OgBadge>
          <OgButton variant="primary" size="sm">Upgrade plan</OgButton>
        </>
      }
    />
  );
}`,
  nextjs: `'use client';

import { useState } from 'react';
import { OgButton, OgDialog } from '@og-ui/react';

export function UpgradeAction() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OgButton variant="primary" onClick={() => setOpen(true)}>
        Upgrade plan
      </OgButton>
      <OgDialog open={open} onOpenChange={setOpen} title="Confirm upgrade" />
    </>
  );
}`,
  vue: `<script setup lang="ts">
import { onMounted } from 'vue';
import { initOgUI } from '@og-ui/core/og-ui.js';

onMounted(() => initOgUI());
</script>

<template>
  <article class="og-card">
    <header class="og-card__header">
      <h3 class="og-card__title">Team Workspace</h3>
      <p class="og-card__description">10 seats · Unlimited theme switching</p>
    </header>
    <footer class="og-card__footer">
      <span class="og-badge og-badge--success">Active</span>
      <button type="button" class="og-button og-button--primary og-button--sm">Upgrade plan</button>
    </footer>
  </article>
</template>`,
  angular: `import { AfterViewInit, Component } from '@angular/core';
import { initOgUI } from '@og-ui/core/og-ui.js';

@Component({
  selector: 'app-billing-card',
  standalone: true,
  template: \`
    <article class="og-card">
      <header class="og-card__header">
        <h3 class="og-card__title">Team Workspace</h3>
        <p class="og-card__description">10 seats · Unlimited theme switching</p>
      </header>
      <footer class="og-card__footer">
        <span class="og-badge og-badge--success">Active</span>
        <button type="button" class="og-button og-button--primary og-button--sm">Upgrade plan</button>
      </footer>
    </article>
  \`,
})
export class BillingCardComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    initOgUI();
  }
}`,
  html: `<article class="og-card">
  <header class="og-card__header">
    <h3 class="og-card__title">Team Workspace</h3>
    <p class="og-card__description">10 seats · Unlimited theme switching</p>
  </header>
  <footer class="og-card__footer">
    <span class="og-badge og-badge--success">Active</span>
    <button type="button" class="og-button og-button--primary og-button--sm">Upgrade plan</button>
  </footer>
</article>`,
};

const HtmlIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3l-2 10" />
  </svg>
);

export function FrameworkShowcase() {
  const [active, setActive] = useState<FrameworkId>('react');
  const codeRef = useRef<HTMLDivElement>(null);
  const code = SNIPPETS[active];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.d-lines',
          { autoAlpha: 0.4, y: 5 },
          { autoAlpha: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
        );
      });
    },
    { scope: codeRef, dependencies: [active], revertOnUpdate: true },
  );

  return (
    <div className="fw-showcase" data-gsap="reveal">
      <div className="fw-showcase__bar">
        <div className="fw-showcase__tabs" role="tablist" aria-label="Framework examples">
          {FRAMEWORKS.map((fw) => (
            <button
              key={fw.id}
              type="button"
              role="tab"
              aria-selected={active === fw.id}
              className="fw-tab"
              onClick={() => setActive(fw.id)}
            >
              {fw.icon ? (
                <img
                  src={fw.icon}
                  alt=""
                  width={16}
                  height={16}
                  className={fw.id === 'nextjs' ? 'fw-tab__icon fw-tab__icon--next' : 'fw-tab__icon'}
                />
              ) : (
                <HtmlIcon />
              )}
              <span>{fw.label}</span>
            </button>
          ))}
        </div>
        <CopyButton text={code} className="fw-copy" />
      </div>
      <div ref={codeRef} className="fw-showcase__code" role="tabpanel">
        <CodeLines code={code} />
      </div>
    </div>
  );
}
