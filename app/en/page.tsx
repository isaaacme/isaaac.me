import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { HomePage } from '@/site/home';

const copy = getCopy('en');

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/',
  title: copy.home.meta.title,
  description: copy.home.meta.description,
  ogDescription: copy.home.meta.ogDescription,
  imageAlt: copy.home.meta.imageAlt,
  image: '/og/home-en.png',
});

export default function Page() {
  return <HomePage locale="en" copy={copy} />;
}
