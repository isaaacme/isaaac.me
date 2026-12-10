import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { ContactPage } from '@/site/contact-page';

const copy = getCopy('he');

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/contact',
  title: copy.contact.meta.title,
  description: copy.contact.meta.description,
  ogDescription: copy.contact.meta.ogDescription,
  imageAlt: copy.contact.meta.imageAlt,
  image: '/og/contact-he.png',
});

export default function Page() {
  return <ContactPage locale="he" copy={copy} />;
}
