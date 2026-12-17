import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { projects } from '@/content/projects';
import { getService, servicePath } from '@/content/services';
import { localePath, type Locale } from '@/lib/locale';
import { Spot } from './spots';

const serviceKeys = ['websites', 'automation', 'ai-training'] as const;
type ServiceKey = (typeof serviceKeys)[number];
type StepSpot = 'talk' | 'notebook' | 'launch' | 'results';

type NetanyaPageCopy = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  secondaryCta: string;
  servicesHeading: string;
  serviceCta: string;
  serviceBlurbs: Record<ServiceKey, string>;
  deliveryAria: string;
  delivery: [string, string][];
  whichSiteHeading: string;
  whichSiteParagraphs: [string, string];
  localHeading: string;
  localIntro: string;
  localPoints: [string, string][];
  areasLabel: string;
  areas: string;
  existingSiteHeading: string;
  existingSiteParagraphs: [string, string];
  processHeading: string;
  steps: [string, string, StepSpot][];
  workHeading: string;
  allProjects: string;
  faqHeading: string;
  faqs: [string, string][];
  ctaTitle: string;
  ctaBody: string;
  businessDescription: string;
  knowsAbout: string[];
};

const netanyaCopy: Record<Locale, NetanyaPageCopy> = {
  he: {
    eyebrow: 'נתניה · השרון · ישראל',
    title: 'אתרים שנמצאים בגוגל.',
    titleAccent: 'בנויים בנתניה, מול הים.',
    lead: 'אני יצחק פלדמן, מעצב ומפתח שגר ועובד בנתניה. אני בונה אתרים, מערכות דיגיטליות ותהליכי AI לעסקים שרוצים שהאתר שלהם יעשה עבודה אמיתית: יימצא בחיפוש, יסביר, ימכור ויקדם את הצעד הבא. נמצאים בעיר או בסביבה? אפשר גם להיפגש לקפה.',
    secondaryCta: 'מה אפשר לעשות יחד',
    servicesHeading: 'מה אפשר לעשות יחד',
    serviceCta: 'לפרטים על השירות',
    serviceBlurbs: {
      websites: 'אתרי תדמית, דפי נחיתה ומערכות דיגיטליות — בנויים נכון מהבסיס: מבנה שגוגל מבין, מהירות, ותוכן שמסביר למה לבחור בכם.',
      automation: 'אוטומציות וסוכני AI שחוסכים שעות עבודה בשבוע — מהטפסים באתר ועד תהליכי הבק-אופיס.',
      'ai-training': 'הדרכה והטמעת AI לצוותים ולבעלי עסקים — איך לעבוד עם הכלים החדשים בבטחה וביעילות.',
    },
    deliveryAria: 'לוחות זמנים אופייניים',
    delivery: [
      ['דף נחיתה', 'עד שני ימי עבודה'],
      ['אתר תדמית', 'החל משבועיים'],
      ['מערכות ופורטלים', 'לפי אפיון ופגישות'],
    ],
    whichSiteHeading: 'איזה אתר העסק שלכם צריך?',
    whichSiteParagraphs: [
      'דף נחיתה מתאים כשיש הצעה אחת וצעד אחד ברור שתרצו שהמבקרים יעשו. אתר תדמית נותן מקום להציג כמה שירותים, להסביר למי הם מתאימים ולאפשר לאנשים להכיר את העסק לפני שהם פונים. אם צריך כניסה למשתמשים, חיבור לכלים אחרים או תהליך עבודה מורכב יותר, ייתכן שצריך מערכת ולא אתר תדמית.',
      'לא חייבים להגיע לשיחה עם החלטה מוכנה. נתחיל ממה שהלקוחות שלכם צריכים להבין ולעשות, ואז נבחר מבנה שמתאים למטרה.',
    ],
    localHeading: 'היתרון המקומי',
    localIntro: 'אפשר לבנות אתר מכל מקום. אבל כששנינו באזור, יש דברים שקורים רק פנים אל פנים.',
    localPoints: [
      ['פגישות פרונטליות', 'בנתניה ובסביבה. לא הכול חייב לקרות בזום — אפשר גם על קפה מול הים.'],
      ['ידע מקומי', 'היכרות עם השוק, העסקים והקהל שאתם מדברים אליו בעיר ובשרון.'],
      ['זמינות אמיתית', 'אותו אזור זמן, אותה שפה, בלי מרחק ובלי מתווכים.'],
    ],
    areasLabel: 'אזורי שירות:',
    areas: 'נתניה · קריית השרון · כפר סבא · רעננה · הרצליה · חדרה — וגם מרחוק, בכל הארץ.',
    existingSiteHeading: 'כבר יש לכם אתר ואתם רוצים שימצאו אותו בגוגל?',
    existingSiteParagraphs: [
      'לפני שמשנים כותרות או מוסיפים עמודים, כדאי להבין מה קורה עכשיו: אילו עמודים גוגל מצליח למצוא, האם יש בעיות טכניות, ומה אנשים מחפשים כשהם מגיעים לעסק כמו שלכם. משם אפשר להחליט מה כדאי לתקן קודם — במבנה האתר, בתוכן או במדידה.',
      'העמוד הזה מתאר גם בניית אתרים עם בסיס לחיפוש וגם בדיקה של אתר קיים. אם אתם מחפשים קידום שוטף, כדאי לברר בשיחה האם זה השירות המתאים לצורך שלכם ומה הוא יכלול.',
    ],
    processHeading: 'איך התהליך עובד',
    steps: [
      ['שיחת היכרות', 'אני לומד מה העסק צריך, מה האתר אמור לקדם ומה המצב היום. בטלפון, בזום או בבית קפה בעיר.', 'talk'],
      ['אפיון ממוקד', 'מגדירים יחד מטרות, תוכן, מבנה והצלחה מדידה. לא מסמך ענק — בדיוק מה שצריך כדי לבנות נכון.', 'notebook'],
      ['בנייה ובדיקות', 'עיצוב, פיתוח, תוכן וחיבורים. בדיקות במובייל ובמחשב, במהירות ובחיפוש.', 'launch'],
      ['השקה ומדידה', 'עולים לאוויר עם מדידה תקינה ב־Search Console וב־Analytics, וממשיכים לשפר לפי מה שאנשים באמת עושים.', 'results'],
    ],
    workHeading: 'עבודות שכבר באוויר',
    allProjects: 'כל הפרויקטים',
    faqHeading: 'שאלות נפוצות',
    faqs: [
      ['כמה עולה לבנות אתר בנתניה?', 'תלוי בהיקף: דף נחיתה, אתר תדמית או מערכת מלאה הם דברים שונים. אחרי שיחה קצרה תקבלו הצעה ברורה עם מחיר ולוח זמנים — לא מחירון גנרי. פרויקטים מתחילים מ־3,000 ₪.'],
      ['איך מקדמים אתר בנתניה בפועל?', 'מתחילים בבסיס טכני תקין: מה גוגל סורק, מה חסום ואיזה תוכן חסר. אז בונים מבנה, כותרות ותוכן סביב מה שאנשים באזור באמת מחפשים, ומודדים ב־Search Console. זו עבודה שיטתית — לא טריק אחד, והיא מתחילה עוד בבניית האתר.'],
      ['חייבים להיפגש פיזית?', 'לא. אפשר לנהל את כל הפרויקט מרחוק, ואני עובד עם לקוחות בכל הארץ. הפגישה בנתניה היא יתרון, לא תנאי — אבל היא קיימת.'],
      ['אתה גם מקדם אתרים קיימים?', 'קידום טכני מתחיל באבחון: מה גוגל סורק, מה חסום, אילו דפים לא מאונדקסים ומה כדאי לתקן קודם. לפעמים התשובה היא תיקון, ולפעמים בנייה מחדש של מה שצריך.'],
      ['אפשר אתר בעברית ובאנגלית?', 'כן, וגם בשפות נוספות. אני בונה מבנה רב־לשוני תקין עם hreflang, כתובות מסודרות ותוכן מותאם לכל קהל — האתר הזה עצמו הוא הדוגמה.'],
      ['מה קורה אחרי שהאתר באוויר?', 'האתר שלכם, עם גישות מלאות לכל החלקים. אני נשאר זמין לשינויים, עדכונים ושיפורים — בלי חוזה חודשי מחייב.'],
    ],
    ctaTitle: 'גרים או עובדים בנתניה? בואו נדבר.',
    ctaBody: 'שיחת התאמה קצרה: בטלפון, בזום או על קפה בעיר. נבין מה האתר אמור לעשות ומה הדרך הקצרה לשם.',
    businessDescription: 'עיצוב ובניית אתרים, קידום טכני, אוטומציות והטמעת AI לעסקים בנתניה, בשרון ובכל הארץ.',
    knowsAbout: ['בניית אתרים', 'SEO טכני', 'אוטומציה לעסקים', 'הטמעת AI'],
  },
  en: {
    eyebrow: 'Netanya · HaSharon · Israel',
    title: 'Websites that get found on Google.',
    titleAccent: 'Built in Netanya, by the sea.',
    lead: 'I’m Isaac Feldman, a designer and developer living and working in Netanya. I build websites, digital systems and AI workflows for businesses that want their site to do real work: get found in search, explain, sell, and move people to the next step. In the city or nearby? We can meet for coffee.',
    secondaryCta: 'What we can do together',
    servicesHeading: 'What we can do together',
    serviceCta: 'Service details',
    serviceBlurbs: {
      websites: 'Brochure sites, landing pages and digital systems — built properly from the ground up: a structure Google understands, speed, and content that explains why people should choose you.',
      automation: 'Automations and AI agents that save hours every week — from website forms to back-office workflows.',
      'ai-training': 'AI training and implementation for teams and business owners — how to use the new tools safely and effectively.',
    },
    deliveryAria: 'Typical timelines',
    delivery: [
      ['Landing page', 'Within two business days'],
      ['Brochure site', 'From two weeks'],
      ['Systems and portals', 'Per spec and meetings'],
    ],
    whichSiteHeading: 'What kind of website does your business need?',
    whichSiteParagraphs: [
      'A landing page works when you have one offer and one clear next step for visitors. A brochure site gives you room to explain several services and help people get to know the business before they reach out. If visitors need accounts, integrations or a more complex workflow, you may need a system rather than a brochure site.',
      'You do not have to decide before we talk. We can start with what your customers need to understand and do, then choose a structure that fits.',
    ],
    localHeading: 'The local advantage',
    localIntro: 'A website can be built from anywhere. But when we are in the same area, some things only happen face to face.',
    localPoints: [
      ['In-person meetings', 'In Netanya and the surrounding area. Not everything has to happen on Zoom — we can also have coffee by the sea.'],
      ['Local knowledge', 'Familiarity with the market, businesses and audience you are speaking to in the city and HaSharon.'],
      ['Real availability', 'Same time zone, same language, no distance and no intermediaries.'],
    ],
    areasLabel: 'Service areas:',
    areas: 'Netanya · Kiryat HaSharon · Kfar Saba · Ra’anana · Herzliya · Hadera — and remotely anywhere in Israel.',
    existingSiteHeading: 'Already have a site but want people to find it on Google?',
    existingSiteParagraphs: [
      'Before changing headings or adding pages, it helps to see what is happening now: which pages Google can find, whether there are technical problems, and what people search for when looking for a business like yours. Then we can decide what to address first — the site structure, the content or the measurement.',
      'This page covers both building a site with a foundation for search and checking an existing site. If you need ongoing SEO, let’s discuss whether that is the right service for you and what it would involve.',
    ],
    processHeading: 'How the process works',
    steps: [
      ['Intro call', 'I learn what the business needs, what the site should drive and where things stand today. By phone, on Zoom or in a café in town.', 'talk'],
      ['Focused spec', 'Together we define goals, content, structure and measurable success. Not a giant document — exactly what is needed to build it right.', 'notebook'],
      ['Build and test', 'Design, development, content and integrations. Tested on mobile and desktop, for speed and for search.', 'launch'],
      ['Launch and measure', 'We launch with proper Search Console and Analytics measurement, then keep improving based on what people actually do.', 'results'],
    ],
    workHeading: 'Work already live',
    allProjects: 'All projects',
    faqHeading: 'Common questions',
    faqs: [
      ['How much does a website cost in Netanya?', 'It depends on scope: a landing page, a brochure site and a full system are different things. After a short call you will get a clear proposal with a price and timeline — not a generic price list. Projects start at ₪3,000.'],
      ['How do you actually promote a site in Netanya?', 'Start with a sound technical base: what Google crawls, what is blocked and what content is missing. Then align the structure, headings and copy with what people in the area actually search for, and measure in Search Console. It is systematic work — not one trick — and it starts while the site is being built.'],
      ['Do we have to meet in person?', 'No. The whole project can run remotely, and I work with clients across Israel. Meeting in Netanya is an advantage, not a requirement — but it is available.'],
      ['Do you also optimize existing sites?', 'Technical SEO starts with an audit: what Google crawls, what is blocked, which pages are not indexed and what is worth fixing first. Sometimes the answer is repair, and sometimes rebuilding what needs rebuilding.'],
      ['Can the site be in Hebrew and English?', 'Yes, and in additional languages too. I build a proper multilingual structure with hreflang, clean URLs and content adapted to each audience — this site itself is the example.'],
      ['What happens after the site is live?', 'The site is yours, with full access to every part. I remain available for changes, updates and improvements — without a mandatory monthly retainer.'],
    ],
    ctaTitle: 'Live or work in Netanya? Let’s talk.',
    ctaBody: 'A short fit call: by phone, on Zoom or over coffee in town. We will understand what the site needs to do and the shortest way there.',
    businessDescription: 'Website design and development, technical SEO, automations and AI implementation for businesses in Netanya, HaSharon and across Israel.',
    knowsAbout: ['Website development', 'Technical SEO', 'Business automation', 'AI implementation'],
  },
};

const featuredSlugs = ['trek-market', 'feministit', 'bridgify', 'alchemiq'];

const businessJsonLdShared = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://isaaac.me/#business',
  name: 'isaaac/ai',
  url: 'https://isaaac.me/',
  image: 'https://isaaac.me/images/isaac/portrait.webp',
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
  knowsLanguage: ['he', 'en'],
};

export function NetanyaPageView({ locale, copy }: { locale: Locale; copy: Copy }) {
  const text = netanyaCopy[locale];
  const featured = featuredSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p) => p != null);
  const businessJsonLd = {
    ...businessJsonLdShared,
    description: text.businessDescription,
    knowsAbout: text.knowsAbout,
  };
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale === 'he' ? 'he-IL' : 'en-US',
    mainEntity: text.faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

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
          <p className="page-hero__eyebrow">{text.eyebrow}</p>
          <h1 className="page-hero__title page-hero__title--article">
            <span>{text.title}</span>
            <span className="page-hero__title-accent">{text.titleAccent}</span>
          </h1>
          <p className="page-hero__lead">{text.lead}</p>
          <p className="service-page__hero-cta">
            <Link className="btn btn--accent" href={localePath(locale, '/contact')}>{copy.chrome.cta}</Link>
            {' '}
            <Link className="btn btn--ghost" href="#services">{text.secondaryCta}</Link>
          </p>
        </header>

      <section className="service-page__section" id="services" aria-labelledby="neta-services" data-reveal>
        <h2 id="neta-services" className="service-page__h2">{text.servicesHeading}</h2>
        <div className="neta-services">
          {serviceKeys.map((key) => {
            const service = getService(key, locale);
            if (!service) return null;
            return (
              <Link key={key} className="neta-service" href={localePath(locale, servicePath(key))}>
                <h3 className="neta-service__title">{service.title}</h3>
                <p className="neta-service__blurb">{text.serviceBlurbs[key]}</p>
                <span className="neta-service__cta">{text.serviceCta}&nbsp;{locale === 'he' ? '←' : '→'}</span>
              </Link>
            );
          })}
        </div>
        <ul className="neta-delivery" aria-label={text.deliveryAria}>
          {text.delivery.map(([what, when]) => (
            <li key={what}><strong>{what}</strong><span>{when}</span></li>
          ))}
        </ul>
      </section>

      <section className="service-page__section" aria-labelledby="neta-which-site" data-reveal>
        <h2 id="neta-which-site" className="service-page__h2">{text.whichSiteHeading}</h2>
        {text.whichSiteParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="service-page__p">{paragraph}</p>
        ))}
      </section>

      <section className="service-page__section neta-local" aria-labelledby="neta-local" data-reveal>
        <div className="neta-local__head">
          <h2 id="neta-local" className="service-page__h2">{text.localHeading}</h2>
          <p className="service-page__p">{text.localIntro}</p>
        </div>
        <Spot name="elevator" className="neta-local__spot" />
        <ul className="neta-points">
          {text.localPoints.map(([title, point]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{point}</p>
            </li>
          ))}
        </ul>
        <p className="neta-areas">
          <strong>{text.areasLabel}</strong> {text.areas}
        </p>
      </section>

      <section className="service-page__section" aria-labelledby="neta-existing-site" data-reveal>
        <h2 id="neta-existing-site" className="service-page__h2">{text.existingSiteHeading}</h2>
        {text.existingSiteParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="service-page__p">{paragraph}</p>
        ))}
      </section>

      <section className="service-page__section" aria-labelledby="neta-process" data-reveal>
        <h2 id="neta-process" className="service-page__h2">{text.processHeading}</h2>
        <ol className="neta-steps">
          {text.steps.map(([title, step, spot], index) => (
            <li key={title} className="neta-step">
              <Spot name={spot} className="neta-step__spot" />
              <div>
                <span className="neta-step__num">{index + 1}</span>
                <h3>{title}</h3>
                <p>{step}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="service-page__section" aria-labelledby="neta-work" data-reveal>
        <h2 id="neta-work" className="service-page__h2">{text.workHeading}</h2>
        <div className="neta-projects">
          {featured.map((project) => (
            <Link key={project.slug} className="neta-project" href={localePath(locale, `/projects/${project.slug}`)}>
              <strong>{project[locale].title}</strong>
              <span>{project[locale].subtitle}</span>
            </Link>
          ))}
        </div>
        <p className="neta-more">
          <Link href={localePath(locale, '/projects')}>{text.allProjects} {locale === 'he' ? '←' : '→'}</Link>
        </p>
      </section>

      <section className="service-page__section neta-faq" aria-labelledby="neta-faq" data-reveal>
        <h2 id="neta-faq" className="service-page__h2">{text.faqHeading}</h2>
        <div className="neta-faq__list">
          {text.faqs.map(([q, a]) => (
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
          <h2 id="neta-cta" className="service-page__h2">{text.ctaTitle}</h2>
          <p className="service-page__p">{text.ctaBody}</p>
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
