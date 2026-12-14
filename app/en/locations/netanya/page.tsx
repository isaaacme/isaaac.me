import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { NetanyaPageView } from '@/site/netanya-page';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/locations/netanya',
  title: 'Web design & SEO in Netanya | Isaac Feldman',
  description: 'Websites for businesses in Netanya and HaSharon with technical SEO and measurement from day one. Meet locally, get a clear proposal, and skip the monthly retainer. Projects from ₪3,000.',
  ogTitle: 'Websites that get found on Google. Built in Netanya, by the sea.',
});

export default function Page() {
  return <NetanyaPageView locale="en" copy={getCopy('en')} />;
}
