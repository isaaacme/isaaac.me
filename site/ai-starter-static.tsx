import Link from 'next/link';
import { localePath, type Locale } from '@/lib/locale';

/** Server-rendered static content for the AI Starter tool page, so the page
 * carries useful information even before (or without) the interactive wizard. */
export function AiStarterStatic({ locale }: { locale: Locale }) {
  const he = locale === 'he';
  return (
    <section className="ai-starter-static" aria-label={he ? 'על הכלי' : 'About this tool'}>
      <div className="ai-starter-static__inner">
        <h2>{he ? 'למי הכלי מתאים?' : 'Who is this tool for?'}</h2>
        <p>
          {he
            ? 'לבעלי עסקים, עצמאים ואנשי צוות שרוצים להתחיל לעבוד עם בינה מלאכותית ולא בטוחים מאיפה. לא צריך רקע טכני — רק משימות אמיתיות מהעבודה שלכם.'
            : 'For business owners, freelancers and team members who want to start working with AI and are not sure where to begin. No technical background needed — just real tasks from your work.'}
        </p>

        <h2>{he ? 'מה מקבלים בסוף?' : 'What do you get at the end?'}</h2>
        <p>
          {he
            ? 'אחרי שש שאלות קצרות מקבלים מפת דרכים אישית:'
            : 'After six short questions you get a personal roadmap:'}
        </p>
        <ul>
          <li>
            {he
              ? 'הכלים שמתאימים למטרות ולתקציב שלכם'
              : 'The tools that fit your goals and budget'}
          </li>
          <li>
            {he
              ? 'תוכנית מעשית לשבוע הראשון, צעד אחר צעד'
              : 'A practical first-week plan, step by step'}
          </li>
          <li>
            {he
              ? 'קישורים למדריכים ולתוכן רלוונטי להמשך'
              : 'Links to guides and relevant content for what comes next'}
          </li>
        </ul>
        <p>
          {he
            ? 'התוצאה מופיעה מיד במסך — בלי אימייל, בלי הרשמה ובלי תשלום.'
            : 'The result appears on screen immediately — no email, no sign-up and no payment.'}
        </p>

        <h2>{he ? 'איך נראית תוצאה? דוגמה' : 'What does a result look like? An example'}</h2>
        <p>
          {he
            ? 'מעצבת שרוצה לחסוך זמן כתיבה תקבל המלצה על כלי שיחה מרכזי, משימת תרגול ראשונה — כתיבת תיאור פרויקט אחד מהתיק שלה — וצעדים מדורגים לשבוע הראשון, כולל איך לבדוק שהתוצר טוב לפני שמשתמשים בו.'
            : 'A designer who wants to save writing time would get a recommendation for a central chat tool, a first practice task — writing one project description from her portfolio — and graded steps for the first week, including how to check the output is good before using it.'}
        </p>

        <h2>{he ? 'רוצים ללמוד עם ליווי אישי?' : 'Prefer learning with personal guidance?'}</h2>
        <p>
          {he
            ? 'הכלי נותן נקודת התחלה. אם אתם מעדיפים ללמוד צעד אחר צעד עם מישהו שמכיר את העבודה שלכם, יש מסלול הכשרה אישי של עשרה מפגשים שמתחיל במפגש ראשון ב־150 ₪.'
            : 'The tool gives you a starting point. If you prefer learning step by step with someone who knows your work, there is a personal training path of ten sessions, starting with a ₪150 first session.'}
        </p>
        <p>
          <Link className="ai-starter-static__link" href={localePath(locale, '/services/ai-training')}>
            {he ? 'לפרטים על ההכשרה האישית' : 'More about personal training'} {he ? '←' : '→'}
          </Link>
        </p>
      </div>
    </section>
  );
}
