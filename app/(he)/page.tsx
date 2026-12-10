import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { HomePage } from '@/site/home';

const copy = getCopy('he');

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/',
  title: copy.home.meta.title,
  description: copy.home.meta.description,
  ogDescription: copy.home.meta.ogDescription,
  imageAlt: copy.home.meta.imageAlt,
  image: '/og/home-he.png',
});

export default function Page() {
  return <HomePage locale="he" copy={copy} />;
}
