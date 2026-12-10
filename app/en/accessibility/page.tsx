import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/site/legal-page';

const copy = getCopy('en');

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/accessibility',
  title: copy.legal.accessibility.title,
  description: copy.legal.accessibility.description,
  ogDescription: copy.legal.accessibility.ogDescription,
  imageAlt: copy.legal.accessibility.imageAlt,
  image: '/og/accessibility-en.png',
});

export default function Page() {
  return <LegalPage locale="en" copy={copy} page="accessibility" />;
}
