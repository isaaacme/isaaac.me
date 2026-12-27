import type { Metadata } from 'next';
import { getAiStarterResources } from '@/lib/ai-starter-content';
import { pageMetadata } from '@/lib/seo';
import { AiStarter } from '@/site/ai-starter';
import '@/app/en/tools/ai-starter/ai-starter.css';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/tools/ai-starter',
  title: 'My First AI — נקודת ההתחלה שלכם ב-AI',
  description: 'ענו על כמה שאלות פשוטות וקבלו מפת דרכים אישית: כלים מתאימים, תוכנית לשבוע הראשון ותוכן רלוונטי — בלי אימייל ובלי הרשמה.',
  ogTitle: 'My First AI — מאיפה מתחילים עם AI?',
  ogDescription: 'שש שאלות קצרות מחזירות תוכנית התחלה פרקטית לשימוש ב-AI.',
});

export default function Page() {
  return <AiStarter locale="he" resources={getAiStarterResources('he')} />;
}
