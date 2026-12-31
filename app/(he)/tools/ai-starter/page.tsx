import type { Metadata } from 'next';
import { getAiStarterResources } from '@/lib/ai-starter-content';
import { pageMetadata, webAppJsonLd, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
import { AiStarter } from '@/site/ai-starter';
import { AiStarterStatic } from '@/site/ai-starter-static';
import '@/app/en/tools/ai-starter/ai-starter.css';

const description =
  'ענו על כמה שאלות פשוטות וקבלו מפת דרכים אישית: כלים מתאימים, תוכנית לשבוע הראשון ותוכן רלוונטי — בלי אימייל ובלי הרשמה.';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/tools/ai-starter',
  title: 'My First AI — נקודת ההתחלה שלכם ב-AI',
  description,
  ogTitle: 'My First AI — מאיפה מתחילים עם AI?',
  ogDescription: 'שש שאלות קצרות מחזירות תוכנית התחלה פרקטית לשימוש ב-AI.',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'he',
          path: '/tools/ai-starter',
          name: 'My First AI',
          description,
          mainEntity: webAppJsonLd('My First AI', description),
        })}
      />
      <AiStarter locale="he" resources={getAiStarterResources('he')} />
      <AiStarterStatic locale="he" />
    </>
  );
}
