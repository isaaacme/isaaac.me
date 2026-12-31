import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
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
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'en',
          path: '/privacy',
          type: 'WebPage',
          name: copy.legal.privacy.title,
          description: copy.legal.privacy.description,
        })}
      />
      <LegalPage locale="en" copy={copy} page="privacy" />
    </>
  );
}
