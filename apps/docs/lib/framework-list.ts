// Kept apart from frameworks.ts so client components don't bundle every component's docs.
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
