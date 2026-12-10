import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { projects } from '@/content/projects';
import { getService, servicePath } from '@/content/services';
import { localePath, type Locale } from '@/lib/locale';
import { Spot } from './spots';

const serviceKeys = ['websites', 'automation', 'ai-training'] as const;

const serviceBlurbs: Record<(typeof serviceKeys)[number], string> = {
  websites: 'אתרי תדמית, דפי נחיתה ומערכות דיגיטליות — בנויים נכון מהבסיס: מבנה שגוגל מבין, מהירות, ותוכן שמסביר למה לבחור בכם.',
  automation: 'אוטומציות וסוכני AI שחוסכים שעות עבודה בשבוע — מהטפסים באתר ועד תהליכי הבק-אופיס.',
  'ai-training': 'הדרכה והטמעת AI לצוותים ולבעלי עסקים — איך לעבוד עם הכלים החדשים בבטחה וביעילות.',
};

const delivery: [string, string][] = [
  ['דף נחיתה', 'עד שני ימי עבודה'],
  ['אתר תדמית', 'החל משבועיים'],
  ['מערכות ופורטלים', 'לפי אפיון ופגישות'],
];

const localPoints: [string, string][] = [
  ['פגישות פרונטליות', 'בנתניה ובסביבה. לא הכול חייב לקרות בזום — אפשר גם על קפה מול הים.'],
  ['ידע מקומי', 'היכרות עם השוק, העסקים והקהל שאתם מדברים אליו בעיר ובשרון.'],
  ['זמינות אמיתית', 'אותו אזור זמן, אותה שפה, בלי מרחק ובלי מתווכים.'],
];

const steps: [string, string, 'talk' | 'notebook' | 'launch' | 'results'][] = [
  ['שיחת היכרות', 'אני לומד מה העסק צריך, מה האתר אמור לקדם ומה המצב היום. בטלפון, בזום או בבית קפה בעיר.', 'talk'],
  ['אפיון ממוקד', 'מגדירים יחד מטרות, תוכן, מבנה והצלחה מדידה. לא מסמך ענק — בדיוק מה שצריך כדי לבנות נכון.', 'notebook'],
  ['בנייה ובדיקות', 'עיצוב, פיתוח, תוכן וחיבורים. בדיקות במובייל ובמחשב, במהירות ובחיפוש.', 'launch'],
  ['השקה ומדידה', 'עולים לאוויר עם מדידה תקינה ב־Search Console וב־Analytics, וממשיכים לשפר לפי מה שאנשים באמת עושים.', 'results'],
];

const faqs: [string, string][] = [
  ['כמה עולה לבנות אתר בנתניה?', 'תלוי בהיקף: דף נחיתה, אתר תדמית או מערכת מלאה הם דברים שונים. אחרי שיחה קצרה תקבלו הצעה ברורה עם מחיר ולוח זמנים — לא מחירון גנרי. פרויקטים מתחילים מ־3,000 ₪.'],
  ['איך מקדמים אתר בנתניה בפועל?', 'מתחילים בבסיס טכני תקין: מה גוגל סורק, מה חסום ואיזה תוכן חסר. אז בונים מבנה, כותרות ותוכן סביב מה שאנשים באזור באמת מחפשים, ומודדים ב־Search Console. זו עבודה שיטתית — לא טריק אחד, והיא מתחילה עוד בבניית האתר.'],
  ['חייבים להיפגש פיזית?', 'לא. אפשר לנהל את כל הפרויקט מרחוק, ואני עובד עם לקוחות בכל הארץ. הפגישה בנתניה היא יתרון, לא תנאי — אבל היא קיימת.'],
  ['אתה גם מקדם אתרים קיימים?', 'קידום טכני מתחיל באבחון: מה גוגל סורק, מה חסום, אילו דפים לא מאונדקסים ומה כדאי לתקן קודם. לפעמים התשובה היא תיקון, ולפעמים בנייה מחדש של מה שצריך.'],
  ['אפשר אתר בעברית ובאנגלית?', 'כן, וגם בשפות נוספות. אני בונה מבנה רב־לשוני תקין עם hreflang, כתובות מסודרות ותוכן מותאם לכל קהל — האתר הזה עצמו הוא הדוגמה.'],
  ['מה קורה אחרי שהאתר באוויר?', 'האתר שלכם, עם גישות מלאות לכל החלקים. אני נשאר זמין לשינויים, עדכונים ושיפורים — בלי חוזה חודשי מחייב.'],
];

const featuredSlugs = ['trek-market', 'feministit', 'bridgify', 'alchemiq'];

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://isaaac.me/#business',
  name: 'isaaac/ai',
  url: 'https://isaaac.me/',
  image: 'https://isaaac.me/images/isaac/portrait.webp',
  description: 'עיצוב ובניית אתרים, קידום טכני, אוטומציות והטמעת AI לעסקים בנתניה, בשרון ובכל הארץ.',
  areaServed: [
    { '@type': 'City', name: 'Netanya' },
    { '@type': 'AdministrativeArea', name: 'HaSharon' },
    { '@type': 'Country', name: 'Israel' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Netanya', addressCountry: 'IL' },
  founder: { '@type': 'Person', name: 'Isaac Feldman', url: 'https://isaaac.me/' },
  sameAs: [
    'https://www.linkedin.com/in/isaac-feldman/',
    'https://github.com/isaaacme',
    'https://x.com/isaaacme',
  ],
  knowsAbout: ['בניית אתרים', 'SEO טכני', 'אוטומציה לעסקים', 'הטמעת AI'],
  knowsLanguage: ['he', 'en'],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export function NetanyaPageView({ locale, copy }: { locale: Locale; copy: Copy }) {
  const featured = featuredSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p) => p != null);

  return (
    <article className="netanya-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      

      <div className="site-screen site-screen--white netanya-body">
      <div className="netanya-body__inner">
      <header className="page-hero netanya-hero">
          <div className="page-hero__spot" aria-hidden="true">
            <Spot name="cliff" />
          </div>
          <p className="page-hero__eyebrow">נתניה · השרון · ישראל</p>
          <h1 className="page-hero__title page-hero__title--article">
            <span>אתרים שנמצאים בגוגל.</span>
            <span className="page-hero__title-accent">בנויים בנתניה, מול הים.</span>
          </h1>
          <p className="page-hero__lead">
            אני יצחק פלדמן, מעצב ומפתח שגר ועובד בנתניה. אני בונה אתרים, מערכות דיגיטליות ותהליכי AI לעסקים
            שרוצים שהאתר שלהם יעשה עבודה אמיתית: יימצא בחיפוש, יסביר, ימכור ויקדם את הצעד הבא.
            נמצאים בעיר או בסביבה? אפשר גם להיפגש לקפה.
          </p>
          <p className="service-page__hero-cta">
            <Link className="btn btn--accent" href={localePath(locale, '/contact')}>{copy.chrome.cta}</Link>
            {' '}
            <Link className="btn btn--ghost" href="#services">מה אפשר לעשות יחד</Link>
          </p>
        </header>
      

      <section className="service-page__section" id="services" aria-labelledby="neta-services" data-reveal>
        <h2 id="neta-services" className="service-page__h2">מה אפשר לעשות יחד</h2>
        <div className="neta-services">
          {serviceKeys.map((key) => {
            const service = getService(key, 'he');
            if (!service) return null;
            return (
              <Link key={key} className="neta-service" href={servicePath(key)}>
                <h3 className="neta-service__title">{service.title}</h3>
                <p className="neta-service__blurb">{serviceBlurbs[key]}</p>
                <span className="neta-service__cta">לפרטים על השירות&nbsp;←</span>
              </Link>
            );
          })}
        </div>
        <ul className="neta-delivery" aria-label="לוחות זמנים אופייניים">
          {delivery.map(([what, when]) => (
            <li key={what}><strong>{what}</strong><span>{when}</span></li>
          ))}
        </ul>
      </section>

      <section className="service-page__section neta-local" aria-labelledby="neta-local" data-reveal>
        <div className="neta-local__head">
          <h2 id="neta-local" className="service-page__h2">היתרון המקומי</h2>
          <p className="service-page__p">אפשר לבנות אתר מכל מקום. אבל כששנינו באזור, יש דברים שקורים רק פנים אל פנים.</p>
        </div>
        <Spot name="elevator" className="neta-local__spot" />
        <ul className="neta-points">
          {localPoints.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <p className="neta-areas">
          <strong>אזורי שירות:</strong> נתניה · קריית השרון · כפר סבא · רעננה · הרצליה · חדרה — וגם מרחוק, בכל הארץ.
        </p>
      </section>

      <section className="service-page__section" aria-labelledby="neta-process" data-reveal>
        <h2 id="neta-process" className="service-page__h2">איך התהליך עובד</h2>
        <ol className="neta-steps">
          {steps.map(([title, text, spot], index) => (
            <li key={title} className="neta-step">
              <Spot name={spot} className="neta-step__spot" />
              <div>
                <span className="neta-step__num">{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="service-page__section" aria-labelledby="neta-work" data-reveal>
        <h2 id="neta-work" className="service-page__h2">עבודות שכבר באוויר</h2>
        <div className="neta-projects">
          {featured.map((project) => (
            <Link key={project.slug} className="neta-project" href={localePath(locale, `/projects/${project.slug}`)}>
              <strong>{project.he.title}</strong>
              <span>{project.he.subtitle}</span>
            </Link>
          ))}
        </div>
        <p className="neta-more">
          <Link href={localePath(locale, '/projects')}>כל הפרויקטים ←</Link>
        </p>
      </section>

      <section className="service-page__section neta-faq" aria-labelledby="neta-faq" data-reveal>
        <h2 id="neta-faq" className="service-page__h2">שאלות נפוצות</h2>
        <div className="neta-faq__list">
          {faqs.map(([q, a]) => (
            <details key={q} className="neta-faq__item">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="service-page__section neta-cta" aria-labelledby="neta-cta" data-reveal>
        <Spot name="paraglider" className="neta-cta__spot" />
        <div>
          <h2 id="neta-cta" className="service-page__h2">גרים או עובדים בנתניה? בואו נדבר.</h2>
          <p className="service-page__p">שיחת התאמה קצרה: בטלפון, בזום או על קפה בעיר. נבין מה האתר אמור לעשות ומה הדרך הקצרה לשם.</p>
          <p className="service-page__hero-cta">
            <Link className="btn btn--accent" href={localePath(locale, '/contact')}>{copy.chrome.cta}</Link>
          </p>
        </div>
      </section>
      </div>
      </div>
    </article>
  );
}
