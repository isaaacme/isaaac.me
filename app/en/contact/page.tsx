import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
import { ContactPage } from '@/site/contact-page';

const copy = getCopy('en');

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/contact',
  title: copy.contact.meta.title,
  description: copy.contact.meta.description,
  ogDescription: copy.contact.meta.ogDescription,
  imageAlt: copy.contact.meta.imageAlt,
  image: '/og/contact-en.png',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'en',
          path: '/contact',
          type: 'ContactPage',
          name: copy.contact.meta.title,
          description: copy.contact.meta.description,
        })}
      />
      <ContactPage locale="en" copy={copy} />
    </>
  );
}
