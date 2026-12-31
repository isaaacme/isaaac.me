import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { NetanyaPageView } from '@/site/netanya-page';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/locations/netanya',
  title: 'Website design in Netanya for businesses | Design & technical SEO',
  description: 'Websites for businesses in Netanya and HaSharon, with technical SEO and measurement from day one. Meet locally, no monthly retainer. Projects from ₪3,000.',
  image: '/og/locations-netanya-en.png',
  ogTitle: 'Websites that get found on Google. Built in Netanya, by the sea.',
});

export default function Page() {
  return <NetanyaPageView locale="en" copy={getCopy('en')} />;
}
