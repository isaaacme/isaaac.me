import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
import { LegalPage } from '@/site/legal-page';

const copy = getCopy('he');

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/privacy',
  title: copy.legal.privacy.title,
  description: copy.legal.privacy.description,
  ogDescription: copy.legal.privacy.ogDescription,
  imageAlt: copy.legal.privacy.imageAlt,
  image: '/og/privacy-he.png',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'he',
          path: '/privacy',
          type: 'WebPage',
          name: copy.legal.privacy.title,
          description: copy.legal.privacy.description,
        })}
      />
      <LegalPage locale="he" copy={copy} page="privacy" />
    </>
  );
}
