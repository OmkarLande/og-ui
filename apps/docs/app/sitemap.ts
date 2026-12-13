import type { MetadataRoute } from 'next';
import { components } from '../lib/components';

export const dynamic = 'force-static';

const base = 'https://ui.ogom.in';
const pages = ['/', '/docs/installation/', '/docs/theming/', '/docs/theming/contract/', '/docs/cli/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...components.map((c) => `/docs/components/${c.slug}/`)].map((p) => ({ url: base + p }));
}
