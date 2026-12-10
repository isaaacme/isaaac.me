import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/site/legal-page';

const copy = getCopy('en');

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/privacy',
  title: copy.legal.privacy.title,
  description: copy.legal.privacy.description,
  ogDescription: copy.legal.privacy.ogDescription,
  imageAlt: copy.legal.privacy.imageAlt,
  image: '/og/privacy-en.png',
});

export default function Page() {
  return <LegalPage locale="en" copy={copy} page="privacy" />;
}
