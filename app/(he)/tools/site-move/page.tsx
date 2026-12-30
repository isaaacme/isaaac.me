import type { Metadata } from 'next';
import { pageMetadata, webAppJsonLd, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
import { SiteMove } from '@/site/site-move';
import '@/app/en/tools/site-move/site-move.css';

const description =
  'ממפים את מה שחשוב באתר הקיים ומקבלים בחינם רשימת בדיקות אישית ובריף לבניית גרסה מקומית בעזרת AI, לפני שנוגעים בדומיין או באחסון.';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/tools/site-move',
  title: 'goSite Move — תוכנית מעבר לאתר שלכם',
  description,
  ogTitle: 'goSite Move — האתר שלכם, הפרק הבא',
  ogDescription: 'תוכנית מעבר ובריף לבנייה עם AI, בלי להעלות דבר לאוויר לפני שבודקים.',
  image: '/og/site-move.jpg',
  imageAlt: 'goSite Move — האתר שלכם, הפרק הבא',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'he',
          path: '/tools/site-move',
          name: 'goSite Move',
          description,
          mainEntity: webAppJsonLd('goSite Move', description),
        })}
      />
      <SiteMove locale="he" />
    </>
  );
}
