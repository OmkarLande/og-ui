import { withIds, type ComponentDoc, type Variant } from './components.ts';

export type FrameworkId = 'react' | 'nextjs' | 'vue' | 'angular' | 'html';

export interface FrameworkMeta {
  id: FrameworkId;
  label: string;
  icon: string | null;
  lang: string;
}

export const FRAMEWORKS: FrameworkMeta[] = [
  { id: 'react', label: 'React', icon: '/assets/icons/react.svg', lang: 'tsx' },
  { id: 'nextjs', label: 'Next.js', icon: '/assets/icons/nextjs.svg', lang: 'tsx' },
  { id: 'vue', label: 'Vue', icon: '/assets/icons/vue.svg', lang: 'vue' },
  { id: 'angular', label: 'Angular', icon: '/assets/icons/angular.svg', lang: 'ts' },
  { id: 'html', label: 'HTML', icon: null, lang: 'html' },
];

const NEEDS_OG_INIT = new Set([
  'dialog',
  'popover',
  'panel',
  'toolbar',
  'command',
  'tabs',
  'segmented',
  'slider',
  'copy-field',
  'dropzone',
  'toast',
  'tooltip',
  'table',
  'marquee',
  'ticker',
  'spotlight',
  'stat',
  'bento',
  'navbar',
  'timeline',
  'carousel',
  'hover-list',
  'link-preview',
  'sidebar',
  'prompt',
  'message',
  'steps',
  'range',
  'number-input',
  'otp',
]);

const CLIENT_INTERACTIVE_REACT =
  /\b(useState|useEffect|useRef|useOgToast|onClick|onChange|onFiles|onRemove|onValueChange|onPageChange|OgDialog|OgCommand|OgTabs|OgSegmented|OgSlider|OgCopyField|OgDropzone|OgCarousel|OgHoverList|OgTicker|OgStat|OgCodeBlock|OgPopover|OgMenu|OgTooltip|OgLinkPreview|OgPanel|OgToolbar|OgSwatches|OgSidebar|OgPrompt|OgMessage|OgSteps|OgRange|OgNumberInput|OgRating|OgOtp)\b/;

function toPascal(slug: string): string {
  return slug
    .split('-')
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join('');
}

function toNextjs(doc: ComponentDoc, reactCode: string): string {
  let code = reactCode.trim();
  const isClient = CLIENT_INTERACTIVE_REACT.test(code);
  const needsLink = ['navbar', 'footer', 'hover-list', 'sidebar'].includes(doc.slug) && !code.includes('linkComponent');

  if (needsLink) {
    code = `import Link from 'next/link';\n${code}`;
    code = code.replace(/<(OgNavbar|OgFooter|OgHoverList|OgSidebarItem)\b/g, '<$1 linkComponent={Link}');
  }

  if (isClient && !code.startsWith("'use client'") && !code.startsWith('"use client"')) {
    code = `'use client';\n\n${code}`;
  }
  return code;
}

function toVue(doc: ComponentDoc, html: string): string {
  const needsInit = NEEDS_OG_INIT.has(doc.slug);
  const hasToastClick = html.includes('window.ogToast');

  let tpl = html.replace(/\bonclick="window\.ogToast\?\.\(([^"]*)\)"/g, '@click="notify($1)"');
  tpl = tpl.replace(/\bonclick="([^"]*)"/g, '@click="$1"');
  const indented = tpl
    .split('\n')
    .map((l) => `  ${l}`)
    .join('\n');

  const scriptLines: string[] = [];
  if (needsInit || hasToastClick) {
    const vueImports = needsInit ? ["import { onMounted } from 'vue';"] : [];
    const coreImports = [needsInit ? 'initOgUI' : '', hasToastClick ? 'ogToast' : ''].filter(Boolean);
    scriptLines.push('<script setup lang="ts">');
    for (const line of vueImports) scriptLines.push(line);
    if (coreImports.length) scriptLines.push(`import { ${coreImports.join(', ')} } from '@og-ui/core/og-ui.js';`);
    if (needsInit) {
      scriptLines.push('');
      scriptLines.push('onMounted(() => initOgUI());');
    }
    if (hasToastClick) {
      scriptLines.push('');
      scriptLines.push('function notify(title: string, opts?: Parameters<typeof ogToast>[1]) {');
      scriptLines.push('  ogToast(title, opts);');
      scriptLines.push('}');
    }
    scriptLines.push('</script>\n');
  }

  return `${scriptLines.join('\n')}<template>\n${indented}\n</template>`;
}

function toAngular(doc: ComponentDoc, html: string): string {
  const needsInit = NEEDS_OG_INIT.has(doc.slug);
  const hasToastClick = html.includes('window.ogToast');
  const className = `${toPascal(doc.slug)}DemoComponent`;

  let tpl = html.replace(/\bonclick="window\.ogToast\?\.\(([^"]*)\)"/g, '(click)="notify($1)"');
  tpl = tpl.replace(/\bonclick="([^"]*)"/g, '(click)="$1"');
  tpl = tpl.replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

  const indentedTpl = tpl
    .split('\n')
    .map((l) => `    ${l}`)
    .join('\n');

  const ngImports = ['Component', ...(needsInit ? ['AfterViewInit'] : [])];
  const coreImports = [needsInit ? 'initOgUI' : '', hasToastClick ? 'ogToast' : ''].filter(Boolean);

  const lines: string[] = [`import { ${ngImports.join(', ')} } from '@angular/core';`];
  if (coreImports.length) {
    lines.push(`import { ${coreImports.join(', ')} } from '@og-ui/core/og-ui.js';`);
  }
  lines.push('');
  lines.push('@Component({');
  lines.push(`  selector: 'app-${doc.slug}-demo',`);
  lines.push('  standalone: true,');
  lines.push('  template: `');
  lines.push(indentedTpl);
  lines.push('  `,');
  lines.push('})');

  const impl = needsInit ? ' implements AfterViewInit' : '';
  if (!needsInit && !hasToastClick) {
    lines.push(`export class ${className} {}`);
  } else {
    lines.push(`export class ${className}${impl} {`);
    if (needsInit) {
      lines.push('  ngAfterViewInit(): void {');
      lines.push('    initOgUI();');
      lines.push('  }');
    }
    if (hasToastClick) {
      if (needsInit) lines.push('');
      lines.push('  notify(title: string, opts?: Parameters<typeof ogToast>[1]): void {');
      lines.push('    ogToast(title, opts);');
      lines.push('  }');
    }
    lines.push('}');
  }

  return lines.join('\n');
}

export function buildFrameworkExamples(doc: ComponentDoc, variant: Variant): Record<FrameworkId, string> {
  const html = withIds(variant.html, doc.slug);
  const react = variant.react.trim();
  return {
    react,
    nextjs: toNextjs(doc, react),
    vue: toVue(doc, html),
    angular: toAngular(doc, html),
    html,
  };
}
