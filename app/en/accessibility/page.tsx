import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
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
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'en',
          path: '/accessibility',
          type: 'WebPage',
          name: copy.legal.accessibility.title,
          description: copy.legal.accessibility.description,
        })}
      />
      <LegalPage locale="en" copy={copy} page="accessibility" />
    </>
  );
}
