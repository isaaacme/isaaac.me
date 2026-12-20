import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { SiteMove } from '@/site/site-move';
import './site-move.css';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/tools/site-move',
  title: 'goSite Move — Your website, a new starting point',
  description: 'Get a free, personalized website migration checklist and AI build brief. Plan a local rebuild of your public pages before you touch hosting or DNS.',
  ogTitle: 'goSite Move — Plan your next website',
  ogDescription: 'A free migration plan and AI build brief for your website. Start with a local preview, not a risky cutover.',
  image: '/og/site-move.jpg',
  imageAlt: 'goSite Move — Your site. Next chapter.',
});

export default function Page() {
  return <SiteMove locale="en" />;
}
