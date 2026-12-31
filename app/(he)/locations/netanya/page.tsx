import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { NetanyaPageView } from '@/site/netanya-page';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/locations/netanya',
  title: 'בניית אתרים בנתניה לעסקים | עיצוב ו-SEO טכני | יצחק פלדמן',
  description: 'בניית אתרים לעסקים בנתניה והשרון: אפיון, עיצוב מותאם, מובייל ו-SEO טכני. בדיקה ראשונית והמלצה על הצעד הנכון לאתר שלכם.',
  image: '/og/locations-netanya-he.png',
  ogTitle: 'אתרים שנמצאים בגוגל. בנויים בנתניה, מול הים.',
});

export default function Page() {
  return <NetanyaPageView locale="he" copy={getCopy('he')} />;
}
