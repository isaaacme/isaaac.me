import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { NetanyaPageView } from '@/site/netanya-page';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/locations/netanya',
  title: 'בניית אתרים וקידום בגוגל בנתניה | יצחק פלדמן',
  description: 'אתרים לעסקים בנתניה והשרון עם SEO טכני ומדידה מהיום הראשון. פגישה פרונטלית בעיר, הצעה ברורה ובלי חוזה חודשי. פרויקטים מ־3,000 ₪.',
  ogTitle: 'אתרים שנמצאים בגוגל. בנויים בנתניה, מול הים.',
  locales: ['he'],
});

export default function Page() {
  return <NetanyaPageView locale="he" copy={getCopy('he')} />;
}
