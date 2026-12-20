import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { SiteMove } from '@/site/site-move';
import '@/app/en/tools/site-move/site-move.css';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/tools/site-move',
  title: 'goSite Move — תוכנית מעבר לאתר שלכם',
  description: 'ממפים את מה שחשוב באתר הקיים ומקבלים בחינם רשימת בדיקות אישית ובריף לבניית גרסה מקומית בעזרת AI, לפני שנוגעים בדומיין או באחסון.',
  ogTitle: 'goSite Move — האתר שלכם, הפרק הבא',
  ogDescription: 'תוכנית מעבר ובריף לבנייה עם AI, בלי להעלות דבר לאוויר לפני שבודקים.',
  image: '/og/site-move.jpg',
  imageAlt: 'goSite Move — האתר שלכם, הפרק הבא',
});

export default function Page() {
  return <SiteMove locale="he" />;
}
