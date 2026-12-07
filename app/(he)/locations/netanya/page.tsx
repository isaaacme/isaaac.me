import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { NetanyaPageView } from '@/site/netanya-page';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/locations/netanya',
  title: 'בניית אתרים וקידום בגוגל בנתניה',
  description: 'בניית אתרים, SEO טכני ואוטומציות AI לעסקים בנתניה והשרון: אתרים שנמצאים בחיפוש, לא רק נראים. נפגשים בעיר, עובדים בכל הארץ.',
  ogTitle: 'אתרים שנמצאים בגוגל. בנויים בנתניה, מול הים.',
  locales: ['he'],
});

export default function Page() {
  return <NetanyaPageView locale="he" copy={getCopy('he')} />;
}
