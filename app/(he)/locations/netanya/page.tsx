import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { NetanyaPageView } from '@/site/netanya-page';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/locations/netanya',
  title: 'בניית אתרים בנתניה וקידום טכני | יצחק פלדמן',
  description: 'אתרים לעסקים בנתניה עם מבנה ברור, בסיס טכני לחיפוש ומדידה. אני יצחק פלדמן, מעצב ומפתח בנתניה. בואו נבדוק מה האתר שלכם צריך.',
  ogTitle: 'אתרים שנמצאים בגוגל. בנויים בנתניה, מול הים.',
});

export default function Page() {
  return <NetanyaPageView locale="he" copy={getCopy('he')} />;
}
