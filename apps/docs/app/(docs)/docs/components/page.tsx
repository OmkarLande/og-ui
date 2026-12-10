import { redirect } from 'next/navigation';
import { components } from '../../../../lib/components';

export default function ComponentsIndexPage() {
  redirect(`/docs/components/${components[0]!.slug}/`);
}
