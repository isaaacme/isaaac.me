import type { Metadata } from 'next';
import { pageMetadata, webAppJsonLd, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
import { SiteMove } from '@/site/site-move';
import './site-move.css';

const description =
  'Get a free, personalized website migration checklist and AI build brief. Plan a local rebuild of your public pages before you touch hosting or DNS.';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/tools/site-move',
  title: 'goSite Move — Your website, a new starting point',
  description,
  ogTitle: 'goSite Move — Plan your next website',
  ogDescription: 'A free migration plan and AI build brief for your website. Start with a local preview, not a risky cutover.',
  image: '/og/site-move.jpg',
  imageAlt: 'goSite Move — Your site. Next chapter.',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'en',
          path: '/tools/site-move',
          name: 'goSite Move',
          description,
          mainEntity: webAppJsonLd('goSite Move', description),
        })}
      />
      <SiteMove locale="en" />
    </>
  );
}
