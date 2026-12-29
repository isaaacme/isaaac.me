import type { SpotName } from '@/site/spots';
import type { BulletIconName } from '@/site/service-diagrams';
import type { Locale } from '@/lib/locale';

/**
 * isaaac/ai Education — four subject hubs + overview.
 * Copy source: isaaac-ai-education-prd-bilingual.md §6, §7, §16 (approved).
 * Single source of truth for prices, lesson counts and the first-lesson policy.
 */

export type PathId = 'research' | 'business' | 'marketing' | 'web-development';

export const EDUCATION_CONFIG = {
  firstLessonIls: 150,
  lessonCount: 10,
  /** Owner approved 2026-12-28: first lesson counts as lesson 1 of 10 and is credited. */
  introCreditEnabled: true,
  sessionMinutes: 60,
  /** Feature toggles for the conversion experiments on the education pages. */
  stickyCtaEnabled: true,
  exitOffer: { enabled: true, minSeconds: 25, minScrollRatio: 0.35, cooldownDays: 7 },
} as const;

export const PATH_PRICES: Record<PathId, number> = {
  research: 2500,
  business: 2500,
  marketing: 2750,
  'web-development': 3000,
};

export const PATH_HUB_SLUGS: Record<PathId, string> = {
  research: 'ai-research',
  business: 'ai-for-business',
  marketing: 'ai-marketing',
  'web-development': 'ai-web-development',
};

export const formatIls = (amount: number, locale: Locale) =>
  locale === 'he' ? `₪${amount.toLocaleString('he-IL')}` : `₪${amount.toLocaleString('en-US')}`;

export const balanceAfterFirstLesson = (pathId: PathId) =>
  PATH_PRICES[pathId] - EDUCATION_CONFIG.firstLessonIls;

export type HubUseCase = {
  situation: string;
  aiWorkflow: string;
  humanResponsibility: string;
};

export type Lesson = { title: string; description: string };

export type EducationPath = {
  id: PathId;
  /** Overview card. */
  cardTitle: string;
  cardPromise: string;
  cardAudience: string;
  cardOutcomes: string[];
  /** Curriculum detail on the hub's #education section. */
  learnWhat: string[];
  forWhom: string;
  deliverable: string;
  lessons: Lesson[];
  ctaStart: string;
};

export type HubRoute = {
  icon: BulletIconName;
  title: string;
  text: string;
  ctaLabel: string;
  href: string;
};

export type SubjectHub = {
  pathId: PathId;
  slug: string;
  navLabel: string;
  title: string;
  metaDescription: string;
  h1: string;
  hero: string[];
  secondaryCta: { label: string; href: string };
  useCasesHeading: string;
  useCasesIntro?: string;
  situations: HubUseCase[];
  explorer: {
    heading: string;
    text?: string;
    items?: string[];
    ctaLabel: string;
    href: string;
  };
  routesHeading: string;
  routes: HubRoute[];
  proofHeading: string;
  proofNote?: string;
  proofLinks: { label: string; href: string }[];
  faqHeading: string;
  faqs: [string, string][];
  finalHeading: string;
  finalParagraph: string;
  finalCta: string;
  spot: SpotName;
  h1Accent: string;
};

export type HubLocaleCopy = {
  paths: Record<PathId, EducationPath>;
  hubs: SubjectHub[];
  ui: {
    aiWorkflowLabel: string;
    humanLabel: string;
    lessonsHeading: string;
    lessonLabel: string;
    outcomeLabel: string;
    forWhomLabel: string;
    deliverableLabel: string;
    priceLabel: string;
    firstLessonLabel: string;
    creditNote: string;
    balanceNote: (balance: string) => string;
    viewPlanCta: string;
    lessonsCountLabel: string;
    pathBreadcrumbLabel: string;
    heroFacts: string[];
    heroNotes: [string, string, string];
    portraitAlt: string;
  };
  overview: {
    title: string;
    metaDescription: string;
    kicker: string;
    h1: string;
    h1Accent: string;
    hero: string[];
    primaryCta: string;
    secondaryCta: { label: string; href: string };
    pathsHeading: string;
    howItWorksHeading: string;
    howItWorksSteps: { title: string; text: string }[];
    firstLessonHeading: string;
    firstLessonText: string[];
    firstLessonCta: string;
    pathSelectorLabel: string;
    unsureLabel: string;
    faqHeading: string;
    faqs: [string, string][];
    implementationHeading: string;
    implementationText: string;
    implementationLinks: { label: string; href: string }[];
    academia: { heading: string; bullets: string[]; paragraphs: string[] };
    relatedHeading: string;
  };
};

/* ------------------------------------------------------------------ */
/* Hebrew                                                              */
/* ------------------------------------------------------------------ */

const HE_PATHS: Record<PathId, EducationPath> = {
  research: {
    id: 'research',
    cardTitle: 'AI Research | מחקר וניהול ידע',
    cardPromise: 'בונים שיטת מחקר חוזרת, הקשר נייד, טבלת ראיות ודוח מאומת לקבלת החלטות.',
    cardAudience: 'מתאים לחוקרים, יועצים, מנהלים, סטודנטים ולמי שעובד עם מידע.',
    cardOutcomes: ['טבלת ראיות: טענה, מקור ואימות', 'הקשר מחקר נייד לשימוש חוזר', 'דוח מאומת לקבלת החלטות'],
    learnWhat: [
      'הופכים שאלות לראיות שאפשר לבדוק ולהחלטות שאפשר להסביר. בונים שיטת מחקר חוזרת בלי להיות תלויים בצ׳אט אחד.',
    ],
    forWhom: 'חוקרים, יועצים, מנהלים, סטודנטים ואנשים שעובדים עם מידע.',
    deliverable: 'דוח מחקר מאומת, טבלת ראיות ושיטת מחקר ניידת.',
    lessons: [
      { title: 'ממחשבה לתדריך מחקר', description: 'תדריך מחקר וממצא ראשון שאומת.' },
      { title: 'נותנים להקשר של המחקר בית', description: 'מסמך הקשר ומצב מחקר לשימוש חוזר.' },
      { title: 'בוחרים כלי ומודל לפי המשימה, לא לפי המותג', description: 'דף החלטה אישי לבחירת כלי מחקר.' },
      { title: 'הופכים שאלות לתהליך חקירה שאפשר לראות', description: 'מפת מחקר ותוכנית איתור מקורות.' },
      { title: 'קודם המקור, אחר כך התשובה', description: 'טבלת ראיות: טענה, מקור, אימות ואי-ודאות.' },
      { title: 'בונים סביבת ידע שמבוססת על מקורות', description: 'אוסף מקורות מסודר וחילוץ ממצאים מאומת.' },
      { title: 'הופכים נתונים למשהו שאפשר להסביר', description: 'טבלת השוואה או תרשים לאחר אימות.' },
      { title: 'מערערים על התוצאה במקום להתפעל ממנה', description: 'בדיקת טענות וממצאים מתוקנים.' },
      { title: 'דוח קצר בלי לאבד את המשמעות', description: 'דוח לקבלת החלטה וקובץ מצב תמציתי.' },
      { title: 'מחקר עצמאי שאפשר לשחזר גם מחר', description: 'דוח מחקר מאומת, טבלת מקורות ושיטת עבודה חוזרת.' },
    ],
    ctaStart: 'לבקשת מפגש ראשון ב-150 ₪',
  },
  business: {
    id: 'business',
    cardTitle: 'AI Business | בינה מלאכותית לעסקים',
    cardPromise: 'מגלים מה כדאי לשנות, בודקים AI על עבודה אמיתית ולוקחים בעלות על תהליך שימושי אחד.',
    cardAudience: 'מתאים לבעלי עסקים קטנים, עצמאים ומנהלים.',
    cardOutcomes: ['מפת הזדמנויות ותהליכים', 'מסמך הקשר עסקי לשימוש חוזר', 'תהליך שנבדק ומפת יישום'],
    learnWhat: [
      'מתחילים מהעבודה האמיתית, בוחרים מה שווה לשנות ובונים תהליך שאפשר לשלוט בו במקום לקנות עוד כלי.',
    ],
    forWhom: 'בעלי עסקים קטנים, עצמאים ומנהלים.',
    deliverable: 'מסמך הקשר עסקי, תהליך שנבדק ומפת יישום מעשית.',
    lessons: [
      { title: 'מתחילים מהעבודה, לא מה-AI', description: 'מפת הזדמנויות ומשימה ראשונה שבוצעה.' },
      { title: 'בונים את ההקשר העסקי פעם אחת', description: 'מסמך הקשר עסקי והוראות עבודה חוזרות.' },
      { title: 'בוחנים כלים על העבודה האמיתית שלכם', description: 'בדיקת כלים והחלטה מה להשאיר או לשנות.' },
      { title: 'מפרקים עבודה לישויות ופעולות', description: 'מפת תהליך ונקודות אישור.' },
      { title: 'בונים תהליך חוזר בהובלה אנושית', description: 'תבנית עובדת וצ׳קליסט אישור.' },
      { title: 'מחליטים מה באמת כדאי לאטמט', description: 'רשימת מועמדים מדורגת לאוטומציה וניסוי ראשון.' },
      { title: 'לקנות, לחבר או לבנות?', description: 'טבלת החלטה ופתרון בהיקף מוגדר.' },
      { title: 'מחברים תהליך קטן בצורה מבוקרת', description: 'אבטיפוס מבוקר או מפרט שאפשר לבדוק.' },
      { title: 'מודדים ערך ומזהים כשמשהו נשבר', description: 'תוצאות בדיקה וצ׳קליסט תחזוקה.' },
      { title: 'מחזירים את השליטה לעסק', description: 'מדריך עבודה לעסק, תהליך שנבדק ומפת המשך.' },
    ],
    ctaStart: 'לבקשת מפגש ראשון ב-150 ₪',
  },
  marketing: {
    id: 'marketing',
    cardTitle: 'AI Marketing | שיווק ותוכן',
    cardPromise: 'בונים הקשר למותג והופכים מסר מקורי אחד לקמפיין מתואם שאפשר למדוד.',
    cardAudience: 'מתאים לבעלי עסקים, אנשי שיווק, מנהלי תוכן ויוצרים.',
    cardOutcomes: ['מסמך הקשר למותג', 'מקור אחד, כמה פורמטים', 'קמפיין קטן ותוכנית מדידה'],
    learnWhat: [
      'בונים תהליך שיווקי סביב המסר שלכם והקהל האמיתי, לא מפעל לתוכן AI. מתחילים ממקור אחד ומפיקים תוצרים שימושיים שאפשר למדוד.',
    ],
    forWhom: 'בעלי עסקים, אנשי שיווק, מנהלי תוכן ויוצרים.',
    deliverable: 'ערכת קמפיין שנבדקה, מסמך הקשר למותג, תהליך פרסום ותוכנית מדידה.',
    lessons: [
      { title: 'מתחילים מבעיה שיווקית אמיתית', description: 'תדריך קמפיין ותוצר ראשוני.' },
      { title: 'בונים הקשר למותג, לא אוסף פרומפטים', description: 'מסמך הקשר למותג וכללי בדיקה.' },
      { title: 'חוקרים כוונת קהל לפני שבוחרים מסר', description: 'מפת קהל וכוונה מבוססת ראיות.' },
      { title: 'הופכים מחשבה לפוסט מקורי', description: 'פוסט מקורי שנבדק ותהליך עריכה חוזר.' },
      { title: 'דואגים שימצאו אתכם לפני שמייצרים עוד תוכן', description: 'תוכנית SEO ותוכן מדורגת.' },
      { title: 'נותנים לייצור ויזואלי שיטת עבודה', description: 'בריף חזותי ונכס שנבדק.' },
      { title: 'מקור אחד, כמה פורמטים', description: 'מקור אחד וערכת תוצרים מתואמת.' },
      { title: 'בונים דף נחיתה סביב פעולה אחת', description: 'תוכן דף נחיתה והשערת המרה לבדיקה.' },
      { title: 'בונים תהליך שיווקי מבוקר', description: 'תרשים תהליך, רשימת אישורים ותוכנית מדידה.' },
      { title: 'מריצים ומשפרים קמפיין קטן', description: 'ערכת קמפיין שנבדקה, מדדים ושיטת עבודה חוזרת.' },
    ],
    ctaStart: 'לבקשת מפגש ראשון ב-150 ₪',
  },
  'web-development': {
    id: 'web-development',
    cardTitle: 'AI Web Development | בניית אתרים ומוצרים דיגיטליים',
    cardPromise: 'מאפיינים, בונים, עורכים ומתחזקים אתר קטן שנבנה עם AI, כולל CMS, Git ושחרור מבוקר.',
    cardAudience: 'מתאים למעצבים, עצמאים, בעלי עסקים ויוצרים. אפשר להתחיל בלי ידע בקוד, בפרויקט בהיקף מתאים.',
    cardOutcomes: ['אפיון ואבטיפוס קטן', 'Git, CMS ושינויים מבוקרים', 'בדיקות, פרסום ותחזוקה'],
    learnWhat: [
      'בונים אתר בעזרת AI שאפשר להבין, לערוך, לפרסם ולתחזק. הדגש ביום שאחרי: בעלות, CMS, Git ושינויים מבוקרים.',
    ],
    forWhom: 'מעצבים, עצמאים, בעלי עסקים ויוצרים; אפשר להתחיל בלי ידע בקוד בפרויקט בהיקף מתאים.',
    deliverable: 'אתר קטן שאפשר לתחזק או אבטיפוס עובד, פרויקט עם גרסאות, תהליך ניהול תוכן ומדריך תפעול. מערכות גדולות דורשות עבודה נוספת.',
    lessons: [
      { title: 'מתחילים מהבעיה האמיתית ומאבטיפוס קטן', description: 'מסמך הקשר ואבטיפוס קטן.' },
      { title: 'מאפיינים את האתר לפני שהסוכן בונה אותו', description: 'PRD לאתר קטן וצ׳קליסט קבלה.' },
      { title: 'מכירים את המפה הטכנית ובוחרים כלים', description: 'החלטת כלים ותשתית וסביבת פרויקט עובדת.' },
      { title: 'מגדירים גרסאות וזיכרון משותף לסוכנים', description: 'פרויקט עם גרסאות, הוראות משותפות ותרגול שחזור.' },
      { title: 'בונים לפי אפיון ומבקרים בעזרת בדיקה', description: 'ממשק עובד, גרסה מתוקנת ותיעוד QA.' },
      { title: 'דואגים שאפשר לערוך את האתר גם אחרי ההשקה', description: 'החלטת CMS ומודל תוכן שאפשר לערוך או חיבור בסיסי.' },
      { title: 'מחברים רק מה שהפרויקט באמת צריך', description: 'אינטגרציה שימושית מבוקרת ותיעוד זרימת נתונים.' },
      { title: 'מדבגים לפי ראיות ובוחרים מודל בחוכמה', description: 'תקלה ניתנת לשחזור, תיקון שנבדק ונקודת שחזור.' },
      { title: 'מתכוננים לפרסום אמיתי ול-SEO טכני', description: 'צ׳קליסט שחרור וגרסת פרסום מאומתת או Staging.' },
      { title: 'לוקחים בעלות על האתר ביום שאחרי', description: 'אתר קטן לתחזוקה או אבטיפוס עובד, ריפו, תהליך ניהול תוכן ומדריך תפעול.' },
    ],
    ctaStart: 'לבקשת מפגש ראשון ב-150 ₪',
  },
};

const HE_HUBS: SubjectHub[] = [
  {
    pathId: 'business',
    slug: 'ai-for-business',
    navLabel: 'AI לעסקים',
    title: 'בינה מלאכותית לעסקים — פתרונות, הדרכה וייעוץ',
    metaDescription: 'גלו איך בינה מלאכותית יכולה להשתלב בעסק: דוגמאות מעשיות, אבחון, הדרכה אישית, אוטומציה וייעוץ. התחילו ממשימה אחת.',
    h1: 'בינה מלאכותית לעסקים, איפה שהיא באמת עוזרת',
    h1Accent: 'איפה שהיא באמת עוזרת',
    hero: [
      'מזהים עבודה חוזרת, בודקים מה משתלם לשנות ובונים תהליך שאתם מבינים ושולטים בו.',
    ],
    secondaryCta: { label: 'לנסות את AI Starter בחינם', href: '/tools/ai-starter' },
    useCasesHeading: 'איך זה נראה בפועל?',
    useCasesIntro: 'ארבעה מצבים מוכרים — ומה קורה כשמכניסים AI לתהליך. בלי הבטחות ריקות: לצד כל דוגמה כתוב גם מה נשאר באחריותכם.',
    situations: [
      {
        situation: 'עסק שירות שמקבל שאלות חוזרות בוואטסאפ',
        aiWorkflow: 'להכין טיוטות תשובה מתוך מידע מאושר על השירות, כך שהמענה ללקוח יוצא מהר ועקבי.',
        humanResponsibility: 'אימות מידע ומחירים, אישור חריגים ושמירה על פרטיות הלקוחות.',
      },
      {
        situation: 'עסק מקומי שצריך להגיב לביקורות ולעדכן תכנים',
        aiWorkflow: 'לנסח תגובות מותאמות לביקורות, להכין פוסטים ועדכוני קטלוג.',
        humanResponsibility: 'אישור כל פרסום ובדיקת דיוק הטענות לפני שיוצא לאוויר.',
      },
      {
        situation: 'עצמאי או יועץ שמכין הצעות וסיכומי פגישות',
        aiWorkflow: 'להמיר הערות מורשות לתדריך, למשימות ולטיוטת הצעה מסודרת.',
        humanResponsibility: 'אימות פרטים, מחיר והתחייבויות לפני שליחה ללקוח.',
      },
      {
        situation: 'צוות קטן שמתקשה למצוא ידע פנימי',
        aiWorkflow: 'לארגן נהלים ומסמכים וליצור עוזר מידע שמוגבל למקורות המאושרים.',
        humanResponsibility: 'ניהול הרשאות, אימות גרסאות ושמירה על גישה מבוקרת למידע.',
      },
    ],
    explorer: {
      heading: 'לא בטוחים מה רלוונטי לכם?',
      text: 'שאלון קצר ואנונימי ממפה את צורכי העסק שלכם וממליץ על כלי ראשון להתחיל איתו, עם פרומפט מוכן להעתקה ותוכנית פשוטה לשבוע הראשון. בלי הרשמה ובלי אימייל.',
      ctaLabel: 'לשאלון ההתחלה',
      href: '/tools/ai-starter',
    },
    routesHeading: 'בוחרים איך להתקדם',
    routes: [
      {
        icon: 'choose-tool',
        title: 'ללמוד לעשות בעצמכם',
        text: 'מסלול הכשרה אישי של עשרה מפגשים, על העבודה האמיתית שלכם.',
        ctaLabel: 'למסלול ההכשרה',
        href: '#education',
      },
      {
        icon: 'repeatable',
        title: 'שנעשה את זה בשבילכם',
        text: 'זיהוי תהליך חוזר ובניית אוטומציה או כלי מותאם לעסק.',
        ctaLabel: 'לשירות האוטומציה',
        href: '/services/automation',
      },
      {
        icon: 'bandage',
        title: 'תקועים על משהו ספציפי?',
        text: 'כלי שלא עובד, חיבור שנשבר או שאלה ממוקדת — פותרים יחד בשיחה.',
        ctaLabel: 'לשיחות העזרה',
        href: '/services/help-calls',
      },
    ],
    proofHeading: 'להעמיק',
    proofNote: 'AI יכול לטעות. בכל תהליך שאנחנו בונים יש בדיקה אנושית, והעלויות והתחזוקה נלקחות בחשבון מראש.',
    proofLinks: [
      { label: 'מה כדאי להפוך לאוטומטי קודם', href: '/posts/what-to-automate-first' },
      { label: 'איך לזהות הבטחות ריקות על AI', href: '/posts/how-to-spot-false-ai-promises' },
      { label: 'מודל חינמי שרץ מקומית — גם לפרטיות', href: '/posts/free-ai-model-slow-great-result' },
      { label: 'כמה באמת עולה טוקן', href: '/posts/how-much-does-a-token-cost' },
    ],
    faqHeading: 'שאלות שבעלי עסקים שואלים',
    faqs: [
      ['האם זה מתאים לעסק קטן?', 'כן, כשמזהים משימה שחוזרת על עצמה או מידע שצריך לארגן. מתחילים בבעיה מוגדרת, גם בלי מערכת מורכבת.'],
      ['האם צריך לרכוש מנויים יקרים?', 'לא בהכרח. העלות משתנה לפי הכלים והשימוש; נבדוק אם פתרון חינמי מספיק ומה יעלה תהליך מותאם.'],
      ['מה עם סודיות המידע של הלקוחות?', 'מגדירים אילו נתונים מותר לשתף, הרשאות ואופן טיפול במידע. לא מעלים מידע רגיש באופן אוטומטי, ובוחנים פתרונות מתאימים לפי הצורך.'],
      ['מה אם אני לא טכנולוגי?', 'מסלול ההכשרה מתחיל מהעבודה שלך ומותאם לרמה.'],
      ['איך יודעים שלא מדובר בהבטחות ריקות?', 'מגדירים משימה, תוצר ובדיקת איכות; לא מניחים שהכל חוסך זמן רק משום שהוא משתמש ב-AI.'],
      ['מה אם אני צריך עזרה ולא קורס?', 'אפשר לפנות לייעוץ נקודתי או לשירות יישום בהתאם לבעיה.'],
    ],
    finalHeading: 'מהי המשימה אחת שאתם שונאים לעשות?',
    finalParagraph: 'ספרו לנו עליה — או התחילו בשאלון האנונימי — ונמצא יחד אם ובאיזה אופן AI יכול לעזור.',
    finalCta: 'בואו נדבר על העסק שלכם',
    spot: 'notebook',
  },
  {
    pathId: 'research',
    slug: 'ai-research',
    navLabel: 'AI למחקר',
    title: 'מחקר וניהול ידע עם בינה מלאכותית',
    metaDescription: 'למדו לעבוד עם AI במחקר, ניתוח מסמכים, הצלבת מקורות והפקת דוחות. דוגמאות מעשיות ומסלול הדרכה אישי.',
    h1: 'מחקר עם בינה מלאכותית, עם ראיות שאפשר לבדוק',
    h1Accent: 'עם ראיות שאפשר לבדוק',
    hero: [
      'הופכים שאלה, מסמכים ומקורות לתהליך מחקר מסודר שאפשר לעמוד מאחוריו.',
    ],
    secondaryCta: { label: 'לראות את תוכנית המפגשים', href: '#education' },
    useCasesHeading: 'איך זה נראה בפועל?',
    useCasesIntro: 'ארבעה מצבי מחקר מוכרים — ומה קורה כשמכניסים AI לתהליך. לצד כל דוגמה כתוב גם מה נשאר באחריותכם.',
    situations: [
      {
        situation: 'יועץ שבוחן ספקים או חלופות',
        aiWorkflow: 'להגדיר שאלות מחקר, לאתר מקורות ולהפיק השוואה מובנית בין האפשרויות.',
        humanResponsibility: 'בדיקת פרטים מול מקור עדכני והתאמה לצרכים בפועל.',
      },
      {
        situation: 'מנהל שקיבל מסמכי פרויקט ארוכים',
        aiWorkflow: 'לסכם מסמכים מורשים, לחלץ החלטות ולסמן שאלות חסרות.',
        humanResponsibility: 'לאמת ציטוטים, התחייבויות ואי-ודאויות לפני קבלת החלטה.',
      },
      {
        situation: 'חוקר או לומד שמנסה להבין נושא מורכב',
        aiWorkflow: 'ליצור מפת נושא, לחבר בין מקורות ולנסח שאלות המשך.',
        humanResponsibility: 'לבדוק אמינות והטיה; לא לבנות על טענות בלתי מאומתות.',
      },
      {
        situation: 'צוות עם דוחות וטבלאות חוזרים',
        aiWorkflow: 'להפיק תקציר, להשוות מגמות ולבנות טבלת ממצאים.',
        humanResponsibility: 'אימות חישובים, יחידות ופרשנות; טיפול הולם במידע.',
      },
    ],
    explorer: {
      heading: 'לפני שמתחילים מחקר',
      text: 'ארבע שאלות שכדאי לענות עליהן לפני שפותחים כלי AI:',
      items: ['מה שאלת המחקר?', 'אילו מקורות זמינים לכם?', 'מה צריך לאמת?', 'מה התוצר שאתם צריכים בסוף?'],
      ctaLabel: 'למסלול ההכשרה במחקר',
      href: '#education',
    },
    routesHeading: 'בוחרים איך להתקדם',
    routes: [
      {
        icon: 'choose-tool',
        title: 'ללמוד לעשות בעצמכם',
        text: 'מסלול הכשרה אישי של עשרה מפגשים, על המחקר האמיתי שלכם.',
        ctaLabel: 'למסלול ההכשרה',
        href: '#education',
      },
      {
        icon: 'repeatable',
        title: 'לבנות תהליך מידע מסודר',
        text: 'אם הבעיה היא תהליך עבודה חוזר — אפשר לבנות אוטומציה או כלי שמטפל בה.',
        ctaLabel: 'לשירות האוטומציה',
        href: '/services/automation',
      },
      {
        icon: 'bandage',
        title: 'תקועים על משהו ספציפי?',
        text: 'כלי שלא עובד או שאלה ממוקדת בתהליך המחקר — פותרים יחד בשיחה.',
        ctaLabel: 'לשיחות העזרה',
        href: '/services/help-calls',
      },
    ],
    proofHeading: 'להעמיק',
    proofNote: 'AI עלול להמציא מקורות ולטעות בביטחון מלא. מחקר טוב עם AI דורש אימות אנושי — ובדיוק לכן הוא גם שימושי.',
    proofLinks: [
      { label: 'כמה באמת עולה טוקן', href: '/posts/how-much-does-a-token-cost' },
      { label: 'מודל חינמי שרץ מקומית — גם לפרטיות', href: '/posts/free-ai-model-slow-great-result' },
      { label: 'איך נראית עבודה עם סוכן קוד ומודלים מתחלפים', href: '/posts/pi-coding-agent-ai-agent-harness-local-models' },
      { label: 'איך לזהות הבטחות ריקות על AI', href: '/posts/how-to-spot-false-ai-promises' },
    ],
    faqHeading: 'שאלות על מחקר עם AI',
    faqs: [
      ['האם AI מחליף מחקר עצמאי?', 'לא. הוא מסייע באיתור, סיכום וארגון; החוקר אחראי לבדיקת המקורות והמסקנות.'],
      ['איך בודקים אם תשובה מבוססת על מקור אמיתי?', 'מבקשים מקורות, פותחים את המסמכים, משווים טענות ומסמנים אי-ודאות.'],
      ['האם ניתן לעבוד עם PDF ומסמכים?', 'כן, בהתאם לכלי ולקבצים שמותר לשתף. נתרגל ארגון מידע ושאלות המבוססות על המקור.'],
      ['מה עם נתונים וגרפים?', 'AI יכול לסייע בניתוח ובתצוגה, אבל יש לאמת חישובים, יחידות והנחות.'],
      ['האם יש צורך ברקע טכני?', 'לא. ההכשרה מותאמת לסוג המחקר ולרמה.'],
      ['האם אפשר ללמוד על פרויקט אמיתי שלי?', 'כן, עם מסמכים מתאימים ומידע שהמשתתף רשאי להשתמש בו.'],
    ],
    finalHeading: 'איזו שאלה אתם מנסים לענות עליה?',
    finalParagraph: 'ספרו על הנושא שאתם חוקרים או על ערימת המסמכים שמחכה לכם, ונבדוק יחד איך AI יכול לעזור בלי לפגוע באיכות.',
    finalCta: 'בואו נדבר על המחקר שלכם',
    spot: 'signpost',
  },
  {
    pathId: 'marketing',
    slug: 'ai-marketing',
    navLabel: 'AI לשיווק',
    title: 'שיווק עם בינה מלאכותית — תוכן, SEO וקמפיינים',
    metaDescription: 'למדו לשלב AI במחקר קהל, כתיבה, תוכן ויזואלי, וידאו, SEO ותכנון קמפיינים. דוגמאות מעשיות ומסלול אישי.',
    h1: 'שיווק עם AI שמתחיל מהמסר שלכם, לא מעוד תוכן',
    h1Accent: 'לא מעוד תוכן',
    hero: [
      'הופכים מחשבה מקורית לתהליך שיווק ותוכן שמתאים למותג ואפשר למדוד.',
    ],
    secondaryCta: { label: 'לראות את תוכנית המפגשים', href: '#education' },
    useCasesHeading: 'איך זה נראה בפועל?',
    useCasesIntro: 'ארבעה מצבים שיווקיים מוכרים — ומה קורה כשמכניסים AI לתהליך. לצד כל דוגמה כתוב גם מה נשאר באחריותכם.',
    situations: [
      {
        situation: 'עסק שרוצה להגיע לקהל רלוונטי',
        aiWorkflow: 'לחקור שאלות של לקוחות, מקורות, נושאים ומסרים — וליצור בריף מסודר.',
        humanResponsibility: 'אימות המחקר והבחנה בין נתונים להשערות.',
      },
      {
        situation: 'צוות עם מאמרי תוכן או פוסטים קיימים',
        aiWorkflow: 'להפוך פוסט מרכזי לגרסאות סושיאל, תסריט ותוכנית הפצה.',
        humanResponsibility: 'עריכה, קול המותג, דיוק ושמירה על זכויות יוצרים.',
      },
      {
        situation: 'בעל עסק שצריך נכסים חזותיים',
        aiWorkflow: 'לפתח כיוון חזותי, ליצור תמונות לדוגמה ולהתאים פורמטים.',
        humanResponsibility: 'לוודא התאמה למותג, הרשאות ושימוש חוקי.',
      },
      {
        situation: 'מנהל שיווק שרוצה לשפר SEO וקמפיינים',
        aiWorkflow: 'לחקור נושאים, להכין תדריך תוכן ולנתח נתוני ביצועים.',
        humanResponsibility: 'אימות נפחים ומדדים, בדיקת טענות לפני פרסום והחלטות תקציב.',
      },
    ],
    explorer: {
      heading: 'לפני שמייצרים תוכן',
      text: 'ארבע שאלות שכדאי לענות עליהן לפני שפותחים כלי AI:',
      items: ['מה המטרה של התוכן?', 'מי הקהל שאתם מדברים אליו?', 'באילו ערוצים אתם פועלים?', 'אילו נכסי תוכן כבר יש לכם?'],
      ctaLabel: 'למסלול ההכשרה בשיווק',
      href: '#education',
    },
    routesHeading: 'בוחרים איך להתקדם',
    routes: [
      {
        icon: 'choose-tool',
        title: 'ללמוד לעשות בעצמכם',
        text: 'מסלול הכשרה אישי של עשרה מפגשים, על השיווק האמיתי שלכם.',
        ctaLabel: 'למסלול ההכשרה',
        href: '#education',
      },
      {
        icon: 'next-step',
        title: 'צריכים ייעוץ ממוקד?',
        text: 'אם אתם צריכים עזרה בביצוע ולא הכשרה — נבדוק יחד מה רלוונטי.',
        ctaLabel: 'ליצירת קשר',
        href: '/contact',
      },
      {
        icon: 'bandage',
        title: 'תקועים על משהו ספציפי?',
        text: 'כלי שלא עובד או שאלה ממוקדת — פותרים יחד בשיחה.',
        ctaLabel: 'לשיחות העזרה',
        href: '/services/help-calls',
      },
    ],
    proofHeading: 'להעמיק',
    proofNote: 'AI מייצר ניסוחים בקלות — אבל המסר, הדיוק וקול המותג נשארים באחריותכם. פרסום לא מבוקר עלול לעלות ביוקר.',
    proofLinks: [
      { label: 'רשימת הבדיקות הטכנית ל-SEO', href: '/posts/technical-seo-checklist' },
      { label: 'מדריך SEO טכני למפתחים ובוני אתרים', href: '/posts/technical-seo-guide' },
      { label: 'איך לזהות הבטחות ריקות על AI', href: '/posts/how-to-spot-false-ai-promises' },
      { label: 'כמה באמת עולה טוקן', href: '/posts/how-much-does-a-token-cost' },
    ],
    faqHeading: 'שאלות על שיווק עם AI',
    faqs: [
      ['האם AI יכול לכתוב את כל התוכן שלי?', 'הוא יכול לעזור בבריף, רעיונות וטיוטות; עורך אנושי אחראי למסר, דיוק, קול המותג ותוצאה.'],
      ['האם צריך ידע בעיצוב?', 'לא בהכרח. נלמד להשתמש בנכסים קיימים ולתת הנחיות חזותיות, בלי להפוך את המסלול להכשרת עיצוב נפרדת.'],
      ['האם זה כולל SEO?', 'כן, נלמד מחקר כוונת חיפוש, מבנה תוכן ובקרה. אין הבטחת דירוג.'],
      ['האם נלמד גם וידאו ואודיו?', 'כן, ברמה המתאימה לתהליך השיווק, כולל תכנון ותסריטים.'],
      ['האם AI יפרסם בשבילי אוטומטית?', 'נלמד לתכנן תהליך מבוקר. פרסומים ותקציבים דורשים אישור מתאים.'],
      ['מה יוצא לי בסוף?', 'תוכנית ותוצרי קמפיין לדוגמה, שמותאמים למטרה אמיתית וניתנים להמשך עבודה.'],
    ],
    finalHeading: 'מה האתגר השיווקי שלכם כרגע?',
    finalParagraph: 'ספרו מה אתם מנסים להשיג — יותר תוכן, קהל מדויק יותר או סדר בערוצים — ונבדוק יחד איפה AI באמת עוזר.',
    finalCta: 'בואו נדבר על השיווק שלכם',
    spot: 'balloon',
  },
  {
    pathId: 'web-development',
    slug: 'ai-web-development',
    navLabel: 'AI לבניית אתרים',
    title: 'בניית אתרים עם בינה מלאכותית — Vibe Coding ו-CMS',
    metaDescription: 'למדו לבנות אתרים עם AI, לתכנן ולבדוק קוד, לעבוד עם Git, לחבר CMS ולהתכונן לפרסום ולתחזוקה עצמאית.',
    h1: 'בניית אתרים עם AI. שולטים באתר גם ביום שאחרי.',
    h1Accent: 'שולטים באתר גם ביום שאחרי.',
    hero: [
      'לומדים לאפיין, לבנות, לערוך ולתחזק אתר או אבטיפוס קטן, בלי תלות בכלי או בספק אחד.',
    ],
    secondaryCta: { label: 'לראות את תוכנית המפגשים', href: '#education' },
    useCasesHeading: 'איך זה נראה בפועל?',
    useCasesIntro: 'ארבעה מצבים מוכרים מעולם בניית האתרים — ומה קורה כשמכניסים AI לתהליך. לצד כל דוגמה כתוב גם מה נשאר באחריותכם.',
    situations: [
      {
        situation: 'בעל עסק שמתחיל אתר תדמית',
        aiWorkflow: 'להגדיר אפיון, להכין מבנה ולייצר דף ראשוני עם כלי AI.',
        humanResponsibility: 'לבדוק מטרות, תוכן, מובייל ונגישות לפני פרסום.',
      },
      {
        situation: 'מעצב שבונה אבטיפוס ב-Vibe Coding',
        aiWorkflow: 'לקבל ממשק ראשוני, לחלק לרכיבים ולשפר רספונסיביות.',
        humanResponsibility: 'לבקר עיצוב, התנהגות ואיכות קוד — לא לקבל את התוצאה הראשונה.',
      },
      {
        situation: 'אתר שנבנה ב-AI ללא מערכת ניהול תוכן',
        aiWorkflow: 'להגדיר מודל תוכן ולבחון חיבור CMS מתאים.',
        humanResponsibility: 'להחליט על ארכיטקטורה, הרשאות, גיבוי ותחזוקה.',
      },
      {
        situation: 'אתר קיים שצריך לפרסם או להעביר',
        aiWorkflow: 'לתכנן בדיקות, Git, הפניות, SEO ותהליך deployment מסודר.',
        humanResponsibility: 'לאמת גיבוי, סביבה, סודות ותצורת production לפני כל שינוי.',
      },
    ],
    explorer: {
      heading: 'לפני שמתחילים לבנות',
      text: 'שאלות שכדאי לענות עליהן לפני שפותחים כלי בנייה:',
      items: ['האם האתר צריך CMS?', 'מי יעדכן את התוכן?', 'האם צריך טפסים, מסד נתונים או תשלומים?', 'איך תנהלו גרסאות?'],
      ctaLabel: 'למסלול ההכשרה בבניית אתרים',
      href: '#education',
    },
    routesHeading: 'בוחרים איך להתקדם',
    routes: [
      {
        icon: 'choose-tool',
        title: 'ללמוד לעשות בעצמכם',
        text: 'מסלול הכשרה אישי של עשרה מפגשים, על הפרויקט האמיתי שלכם.',
        ctaLabel: 'למסלול ההכשרה',
        href: '#education',
      },
      {
        icon: 'landing',
        title: 'צריכים אתר שיבנה עבורכם?',
        text: 'אם אתם רוצים תוצאה מקצועית בלי ללמוד קוד — בואו נדבר על בנייה מלאה.',
        ctaLabel: 'לשירות בניית האתרים',
        href: '/services/websites',
      },
      {
        icon: 'bandage',
        title: 'תקועים על משהו ספציפי?',
        text: 'פרויקט Vibe Coding שנשבר, דיפלוי שלא עולה — פותרים יחד בשיחה.',
        ctaLabel: 'לשיחות העזרה',
        href: '/services/help-calls',
      },
    ],
    proofHeading: 'להעמיק',
    proofNote: 'כלי AI כותבים קוד מהר — אבל בלי גרסאות, גיבויים ובדיקות, תיקון אחד יכול למחוק שעות עבודה. הבנה היא חלק מהמוצר.',
    proofLinks: [
      { label: 'איך יוצאים מוורדפרס נכון', href: '/posts/escaping-wordpress' },
      { label: 'מה זה אפיון אתר ולמה הוא קריטי', href: '/posts/what-is-a-website-specification' },
      { label: 'עשרה דברים שכל Vibe Coder צריך להכיר', href: '/posts/10-things-every-vibe-coder-should-know' },
      { label: 'בוני אתרים ויזואליים לעומת קוד אמיתי', href: '/posts/vibe-coding-visual-website-builders' },
      { label: 'כלי אומדן להעברת אתר', href: '/tools/site-move' },
    ],
    faqHeading: 'שאלות על בניית אתרים עם AI',
    faqs: [
      ['האם אפשר להתחיל בלי ידע בקוד?', 'כן, נתאים את היקף הפרויקט לרמה ונלמד יסודות בזמן העבודה.'],
      ['האם AI באמת יכול לבנות אתר שלם?', 'הוא יכול לסייע בבנייה, אבל נדרש אפיון, בקרת איכות, אבטחה ותחזוקה.'],
      ['האם נלמד לחבר CMS?', 'כן, נבין מתי צריך CMS וכיצד לתכנן או לחבר אחד שמתאים לפרויקט.'],
      ['למה צריך Git?', 'כדי לשמור גרסאות, לבדוק שינויים ולשחזר במקרה של תקלה.'],
      ['מה לגבי דומיין, פרסום ו-SEO?', 'נלמד הכנה לפרסום ובדיקות, עם התאמה לתשתית הרלוונטית.'],
      ['האם בסוף יש אתר מוכן?', 'המטרה היא אתר קטן או אבטיפוס פונקציונלי בהתאם להיקף. פרויקט מורכב עשוי לדרוש זמן נוסף.'],
    ],
    finalHeading: 'מה תרצו לבנות?',
    finalParagraph: 'ספרו על הרעיון או על האתר שתקוע — ונבדוק יחד אם ללמוד לבנות בעצמכם זה הצעד הנכון, או שמדובר בפרויקט לבנייה מקצועית.',
    finalCta: 'בואו נדבר על הפרויקט שלכם',
    spot: 'elevator',
  },
];

const HE_UI: HubLocaleCopy['ui'] = {
  aiWorkflowLabel: 'איך AI עוזר',
  humanLabel: 'מה נשאר באחריותכם',
  lessonsHeading: 'מה נבנה יחד בעשרת המפגשים?',
  lessonLabel: 'מפגש',
  outcomeLabel: 'תוצר',
  forWhomLabel: 'למי מתאים',
  deliverableLabel: 'תוצר מסכם',
  priceLabel: 'מחיר המסלול',
  firstLessonLabel: 'מפגש ראשון',
  creditNote: 'אם ממשיכים למסלול המלא, המפגש הראשון נספר כמפגש 1 מתוך 10 והסכום מתקזז מהמחיר המלא.',
  balanceNote: (balance) => `יתרה לתשלום לאחר המפגש הראשון: ${balance}.`,
  viewPlanCta: 'לתוכנית המסלול',
  lessonsCountLabel: '10 מפגשים של שעה, אונליין בזום',
  pathBreadcrumbLabel: 'מסלול הכשרה',
  heroFacts: ['שעה אחת, אחד על אחד, בזום', 'על משימה אמיתית שלכם', 'ללא התחייבות להמשך'],
  heroNotes: ['שעה אחת, אחד על אחד', 'עובדים על העבודה האמיתית שלך', 'ההקלטה והסיכום נשארים אצלך'],
  portraitAlt: 'יצחק, המדריך, מול המחשב הנייד',
};

const HE_OVERVIEW: HubLocaleCopy['overview'] = {
  title: 'הדרכות בינה מלאכותית לאנשי מקצוע ולעסקים | isaaac/ai Education',
  metaDescription: 'ארבעה מסלולי הכשרת AI מעשיים: מחקר, עסקים, שיווק ובניית אתרים. עשרה מפגשים אישיים ופרויקט מותאם, עם מפגש ראשון ב־150 ₪.',
  kicker: 'isaaac/ai Education',
  h1: 'ללמוד AI דרך העבודה שלכם.',
  h1Accent: 'דרך העבודה שלכם.',
  hero: [
    'ארבעה מסלולים אישיים על העבודה שאתם באמת עושים. הביאו משימה אמיתית למפגש הראשון וקבלו דרך להמשיך באופן עצמאי.',
  ],
  primaryCta: 'לבקשת מפגש ראשון ב-150 ₪',
  secondaryCta: { label: 'להכיר את ארבעת המסלולים', href: '#paths' },
  pathsHeading: 'ארבעה מסלולים',
  howItWorksHeading: 'איך זה עובד?',
  howItWorksSteps: [
    { title: 'בוחרים מוקד', text: 'מחקר, עסקים, שיווק או בניית אתרים — לפי המטרה המקצועית שלך. לא בטוחים? אפשר לברר במפגש הראשון.' },
    { title: 'מתחילים במפגש ראשון ב־150 ₪', text: 'מפגש מעשי של שעה בזום, שבו מגדירים מטרה ועובדים על משימה אמיתית, בלי התחייבות למסלול המלא.' },
    { title: 'ממשיכים בתשעה מפגשים נוספים', text: 'אם מתאים — המפגש הראשון נספר כמפגש 1 מתוך 10 והסכום מתקזז מהמחיר המלא.' },
  ],
  firstLessonHeading: 'המפגש הראשון',
  firstLessonText: [
    'הביאו משימה אחת. נבין את הבעיה, ננסה יחד דרך עבודה בעזרת AI ונבדוק מה כדאי לעשות בהמשך. שעה אחת, אחד על אחד, בזום. 150 ₪, בלי התחייבות למסלול המלא.',
    'אם תחליטו להמשיך, המפגש נספר כמפגש הראשון מתוך עשרה והתשלום מתקזז מהמחיר המלא. כל המפגשים מוקלטים — תקבלו גישה לערוץ יוטיוב פרטי משלכם עם ההקלטות וסיכום מוכן של כל מפגש.',
  ],
  firstLessonCta: 'לבקשת מפגש ראשון ב-150 ₪',
  pathSelectorLabel: 'מסלול שמעניין אתכם',
  unsureLabel: 'עדיין לא בטוחים',
  faqHeading: 'שאלות נפוצות על ההכשרה',
  faqs: [
    ['האם ההדרכה היא אישית?', 'כן. התוכנית הראשונית מיועדת למפגשים אישיים, שבהם מתאימים את נושאי הלימוד לתחום העבודה, לרמת הידע ולמטרות שלך.'],
    ['האם צריך ניסיון קודם עם AI?', 'לא. אפשר להתחיל מהבסיס. למשתתפים שכבר עובדים עם AI נתאים את המפגשים לרמתם ונעבור בהדרגה ליישומים מורכבים יותר.'],
    ['איך בוחרים את המסלול הנכון?', 'בחרו לפי המטרה המקצועית: מחקר וניהול ידע, עבודה עסקית, שיווק או בניית אתרים. אם לא ברור מה הכי מתאים, אפשר לברר יחד במפגש הראשון.'],
    ['מה קורה במפגש הראשון?', 'מגדירים מטרה, מתנסים במשימה מעשית ומבינים כיצד אפשר לבנות תהליך עבודה שיתאים לך. מחיר המפגש 150 ₪, ללא התחייבות למסלול המלא.'],
    ['איך מתקיימים המפגשים?', 'המפגשים מתקיימים אונליין בלבד, בזום. כל מפגש הוא באורך שעה, וניתן לתאם אותו לשעות שנוחות לך.'],
    ['האם המפגשים מוקלטים?', 'כן. כל מפגש מוקלט, ותקבלו גישה לערוץ יוטיוב פרטי משלכם עם כל ההקלטות, לצד סיכום מוכן של כל מפגש — כדי שתוכלו לחזור על החומר בכל זמן.'],
    ['מה מדיניות הביטול?', 'אפשר לבטל או לשנות את מועד המפגש עד 24 שעות לפני תחילתו. ביטול מאוחר יותר או אי־הגעה יחויבו במלוא דמי המפגש.'],
    ['האם 150 ₪ הם תשלום נוסף על המסלול?', 'לא. אם ממשיכים למסלול המלא, המפגש הראשון נספר כמפגש 1 מתוך 10 והסכום ששולם מתקזז מהמחיר המלא.'],
    ['האם צריך לשלם גם על כלי AI?', 'לא בהכרח. נשתמש בכלים בהתאם לצורך ולמה שזמין לך. אם תידרש תוכנה או תוכנית בתשלום, נדון בעלות ובחלופות מראש. מחיר ההכשרה אינו כולל אוטומטית מנויים ושירותים של צד שלישי.'],
    ['האם אפשר לעבוד על פרויקט מהעסק שלי?', 'כן. זה חלק מרכזי מהגישה: נתרגל על עבודה אמיתית ככל האפשר. לפני עבודה עם מידע עסקי או לקוחות, נבדוק אילו פרטים מותר לשתף בכלי AI.'],
    ['האם במסלול Web Development נלמד גם CMS?', 'כן. נלמד מתי יש צורך ב-CMS, כיצד להפריד בין קוד לתוכן ואיך לתכנן או לחבר מערכת ניהול תוכן לפי הצורך והיכולת של הפרויקט. היקף החיבור תלוי בפרויקט ובטכנולוגיה.'],
    ['האם אני מקבל בסוף אתר או מערכת שלמה?', 'המטרה היא לסיים עם תוצר מעשי שמתאים להיקף עשרת המפגשים. מסלול Web Development יכול להסתיים באתר קטן או אבטיפוס פונקציונלי. מערכת מורכבת יותר עשויה לדרוש זמן נוסף.'],
    ['האם ההדרכה מוגבלת לכלי AI מסוים?', 'לא. המטרה היא להבין את תהליך העבודה וכיצד לבחור כלים מתאימים. הכלים משתנים במהירות, ולכן נלמד שיטות שאפשר ליישם גם כשהכלי עצמו משתנה.'],
    ['מה אם אני צריך שירות מקצועי ולא הדרכה?', 'isaaac/ai מספקת גם שירותי בניית אתרים, פיתוח, ייעוץ ואוטומציה. אפשר לבחור ללמוד כיצד לבצע את העבודה, או לפנות אלינו כדי שנעזור בביצוע.'],
  ],
  implementationHeading: 'מעדיפים שיעשו את זה בשבילכם?',
  implementationText: 'ההכשרה מלמדת אתכם לעשות את העבודה בעצמכם. אם מה שאתם צריכים הוא תוצאה מוכנה — אלה השירותים הרלוונטיים:',
  implementationLinks: [
    { label: 'בניית אתרים', href: '/services/websites' },
    { label: 'אוטומציה לעסק', href: '/services/automation' },
    { label: 'פיתוח מותאם', href: '/services/custom-development' },
  ],
  academia: {
    heading: 'סדנת AI לאקדמיה: שיטת עבודה לפקולטות, לדיקנים ולחוקרים',
    bullets: [
      'סקירת ספרות, סיכום מאמרים ובדיקת מקורות בזהירות',
      'סידור סביבת העבודה: ידע, מסמכים וחומרי הוראה',
      'כתיבה ועריכה של טקסטים אקדמיים עם בקרה אנושית',
      'ניתוח מידע כבסיס לקבלת החלטות מנהליות',
      'תהליך עבודה קבוע שממשיך איתכם גם אחרי הסדנה',
    ],
    paragraphs: [
      'הסדנה מתאימה לפקולטות ומחלקות בפורמט קבוצתי, ולחוקרים ואנשי ניהול בליווי אישי. עובדים על החומרים האמיתיים של המשתתפים — מאמרים, סילבוסים, נתוני מחקר — כך שבסוף נשארת דרך עבודה, לא רק רשמים.',
      'אני מגיע מהוראה: הדרכתי במכללת ג׳ון ברייס, ואונליין ליוויתי אנשים פרטיים וקבוצות בעבודה עם AI ובבניית תהליכי עבודה. לכן הדגש הוא לא על הדגמת כלים אלא על שינוי אופן העבודה — עם בדיקת מקורות ובקרה אנושית שעומדות בסטנדרט אקדמי.',
    ],
  },
  relatedHeading: 'עמודי הנושא',
};

export const EDUCATION_HE: HubLocaleCopy = {
  paths: HE_PATHS,
  hubs: HE_HUBS,
  ui: HE_UI,
  overview: HE_OVERVIEW,
};

/* ------------------------------------------------------------------ */
/* English                                                             */
/* ------------------------------------------------------------------ */

const EN_PATHS: Record<PathId, EducationPath> = {
  research: {
    id: 'research',
    cardTitle: 'AI Research | Research and Knowledge Management',
    cardPromise: 'Build a reusable research workflow, portable context, evidence register and a verified decision-ready report.',
    cardAudience: 'For research professionals, consultants, managers, students and anyone working with information.',
    cardOutcomes: ['Evidence register: claim, source, verification', 'Portable, reusable research context', 'A verified, decision-ready report'],
    learnWhat: [
      'Turn questions into evidence you can verify and decisions you can explain. Learn a repeatable research method rather than depending on one chatbot.',
    ],
    forWhom: 'Research professionals, consultants, managers, students and anyone working with information.',
    deliverable: 'A verified research report, evidence register and portable research workflow.',
    lessons: [
      { title: 'From a thought to a research brief', description: 'Research brief and first verified finding.' },
      { title: 'Give the research context a home', description: 'Reusable research context and state file.' },
      { title: 'Choose a model and tool by task, not brand', description: 'Personal research-tool decision sheet.' },
      { title: 'Turn questions into a visible investigation', description: 'Research map and source plan.' },
      { title: 'Source first, answer second', description: 'Evidence register: claim, source, verification and uncertainty.' },
      { title: 'Build a source-based knowledge workspace', description: 'Curated source collection and validated extraction.' },
      { title: 'Make data explainable', description: 'Checked comparison table or analysis chart.' },
      { title: 'Challenge the result rather than admire it', description: 'Claim audit and revised findings.' },
      { title: 'Compress meaning, not evidence', description: 'Decision-ready report and compact state file.' },
      { title: 'Independent research, reproducible tomorrow', description: 'Verified research report, source register and reusable research workflow.' },
    ],
    ctaStart: 'Request a first session — ₪150',
  },
  business: {
    id: 'business',
    cardTitle: 'AI Business | AI for Business',
    cardPromise: 'Find what is worth changing, test AI on real work, and take ownership of one practical workflow.',
    cardAudience: 'For small-business owners, freelancers and managers.',
    cardOutcomes: ['Opportunity and process map', 'Reusable business context', 'A tested workflow and implementation roadmap'],
    learnWhat: [
      'Start with the actual work, choose what is worth changing, and build a process you can control rather than buying another tool.',
    ],
    forWhom: 'Small-business owners, freelancers and managers.',
    deliverable: 'A business context file, tested workflow and practical implementation roadmap.',
    lessons: [
      { title: 'Start with work, not AI', description: 'Opportunity map and completed first task.' },
      { title: 'Build the business context once', description: 'Business context and reusable assistant instructions.' },
      { title: 'Test tools on your real work', description: 'Tool evaluation and keep/change decision.' },
      { title: 'Map work as entities and actions', description: 'Process map and approval points.' },
      { title: 'Create one repeatable human-led workflow', description: 'Working template and review checklist.' },
      { title: 'Decide what is worth automating', description: 'Ranked automation candidates and first experiment.' },
      { title: 'Buy, connect, or build?', description: 'Decision matrix and scoped solution.' },
      { title: 'Connect a small workflow safely', description: 'Controlled workflow prototype or detailed testable specification.' },
      { title: 'Measure value and detect failures', description: 'Test results and maintenance checklist.' },
      { title: 'Hand the workflow back to the business', description: 'Business playbook, tested process and next-step roadmap.' },
    ],
    ctaStart: 'Request a first session — ₪150',
  },
  marketing: {
    id: 'marketing',
    cardTitle: 'AI Marketing | Marketing and Content',
    cardPromise: 'Build a brand context and turn one original message into a coordinated, measurable campaign.',
    cardAudience: 'For business owners, marketers, content managers and creators.',
    cardOutcomes: ['Brand context document', 'One source, multiple media', 'A small campaign with a measurement plan'],
    learnWhat: [
      'Build a marketing process around your own message and real audience, not a factory for AI-generated content. Use one source to create useful assets and measure the result.',
    ],
    forWhom: 'Business owners, marketers, content managers and creators.',
    deliverable: 'Reviewed campaign kit, reusable brand context, publication workflow and measurement plan.',
    lessons: [
      { title: 'Start from a real marketing problem', description: 'Campaign brief and initial asset.' },
      { title: 'Create the brand\'s context, not a prompt collection', description: 'Brand context document and review rules.' },
      { title: 'Research intent before choosing messages', description: 'Evidence-backed audience and intent map.' },
      { title: 'Turn a thought into an original post', description: 'Original reviewed post and editorial process.' },
      { title: 'Build discoverability before more content', description: 'Prioritized SEO/content plan.' },
      { title: 'Give visual production a method', description: 'Marketing visual brief and reviewed asset.' },
      { title: 'One source, multiple media', description: 'One source and coordinated derivative content pack.' },
      { title: 'Build a landing page around one action', description: 'Landing-page copy and a conversion hypothesis.' },
      { title: 'Create a controlled marketing workflow', description: 'Workflow diagram, approval checklist and measurement plan.' },
      { title: 'Run and improve a small campaign', description: 'Reviewed campaign kit, metrics plan and repeatable workflow.' },
    ],
    ctaStart: 'Request a first session — ₪150',
  },
  'web-development': {
    id: 'web-development',
    cardTitle: 'AI Web Development | Websites and Digital Products',
    cardPromise: 'Specify, build, edit and maintain a small AI-built site with CMS, Git and responsible releases.',
    cardAudience: 'For designers, freelancers, business owners and creators; no prior coding required for a suitably scoped project.',
    cardOutcomes: ['Specification and a small prototype', 'Git, CMS and controlled changes', 'Testing, release and maintenance'],
    learnWhat: [
      'Use AI to build a website you can understand, edit, release and maintain. Focus on what happens after generation: ownership, CMS, Git and responsible change.',
    ],
    forWhom: 'Designers, freelancers, business owners and creators; no prior coding required for a suitably scoped project.',
    deliverable: 'A maintainable small website or functional prototype, versioned project, content workflow and operations guide. Larger commercial systems may require more work.',
    lessons: [
      { title: 'Start with the real problem and a tiny prototype', description: 'Project context and small prototype.' },
      { title: 'Specify the site before the agent builds it', description: 'Small-site PRD and acceptance checklist.' },
      { title: 'Learn the technical map and choose tools', description: 'Tool/stack decision with running project environment.' },
      { title: 'Establish version control and shared agent memory', description: 'Versioned project with shared instructions and recovery practice.' },
      { title: 'Build by specification, critique by inspection', description: 'Working interface, corrected version and QA notes.' },
      { title: 'Make the site editable after launch', description: 'CMS decision and editable content model or basic connection.' },
      { title: 'Connect exactly what the project needs', description: 'Controlled useful integration and data-flow documentation.' },
      { title: 'Debug with evidence and choose models intelligently', description: 'Reproducible issue, reviewed fix and recovery point.' },
      { title: 'Prepare for real deployment and technical SEO', description: 'Release checklist and verified deployment or staging build.' },
      { title: 'Own the site the day after', description: 'Small maintainable site or functional prototype, repo, content workflow and operations guide.' },
    ],
    ctaStart: 'Request a first session — ₪150',
  },
};

const EN_HUBS: SubjectHub[] = [
  {
    pathId: 'business',
    slug: 'ai-for-business',
    navLabel: 'AI for Business',
    title: 'AI for Business — Practical Solutions, Training and Consulting',
    metaDescription: 'Discover how AI can fit your business through practical examples, diagnosis, personal training, automation and consulting. Start with one task.',
    h1: 'Put AI to work where it actually helps.',
    h1Accent: 'where it actually helps.',
    hero: [
      'Identify recurring work, test what is worth changing and build a workflow you understand and control.',
    ],
    secondaryCta: { label: 'Try the free AI Starter', href: '/tools/ai-starter' },
    useCasesHeading: 'What does it look like in practice?',
    useCasesIntro: 'Four familiar situations — and what happens when AI enters the process. No empty promises: each example also states what stays in your hands.',
    situations: [
      {
        situation: 'A service business receives repetitive WhatsApp questions',
        aiWorkflow: 'Prepare draft responses using approved service information, so replies go out fast and consistent.',
        humanResponsibility: 'Verify information and prices; approve exceptions; protect privacy.',
      },
      {
        situation: 'A local business needs to respond to reviews and update content',
        aiWorkflow: 'Draft tailored responses, prepare posts and catalogue updates.',
        humanResponsibility: 'Approve publication and verify claims before anything goes live.',
      },
      {
        situation: 'A freelancer or consultant prepares proposals and meeting summaries',
        aiWorkflow: 'Turn authorized notes into a brief, tasks and a proposal draft.',
        humanResponsibility: 'Verify details, prices and commitments before sending.',
      },
      {
        situation: 'A small team struggles to find internal knowledge',
        aiWorkflow: 'Organize procedures and documents; create a source-limited knowledge assistant.',
        humanResponsibility: 'Manage permissions, verify versions and protect access to information.',
      },
    ],
    explorer: {
      heading: 'Not sure what fits you?',
      text: 'A short, anonymous questionnaire maps your business needs and recommends a first tool to start with, a ready-to-copy prompt and a simple plan for the first week. No signup, no email required.',
      ctaLabel: 'Start the questionnaire',
      href: '/tools/ai-starter',
    },
    routesHeading: 'Choose how to move forward',
    routes: [
      {
        icon: 'choose-tool',
        title: 'Learn to do it yourself',
        text: 'A personal ten-lesson training path, working on your actual business tasks.',
        ctaLabel: 'See the training path',
        href: '#education',
      },
      {
        icon: 'repeatable',
        title: 'Have it done for you',
        text: 'Identify a repetitive process and build an automation or tailored tool for the business.',
        ctaLabel: 'Automation service',
        href: '/services/automation',
      },
      {
        icon: 'bandage',
        title: 'Stuck on something specific?',
        text: 'A tool that misbehaves, a broken connection or a focused question — solve it together in one call.',
        ctaLabel: 'Help calls',
        href: '/services/help-calls',
      },
    ],
    proofHeading: 'Go deeper',
    proofNote: 'AI can be wrong. Every workflow we build includes human review, and costs and upkeep are considered up front.',
    proofLinks: [
      { label: 'What to automate first', href: '/posts/what-to-automate-first' },
      { label: 'How to spot false AI promises', href: '/posts/how-to-spot-false-ai-promises' },
      { label: 'A free model that runs locally — privacy included', href: '/posts/free-ai-model-slow-great-result' },
      { label: 'How much does a token really cost', href: '/posts/how-much-does-a-token-cost' },
    ],
    faqHeading: 'Questions business owners ask',
    faqs: [
      ['Is this suitable for a small business?', 'Yes, when there is a repetitive task or information to organize. Start with a defined problem, even without a complex system.'],
      ['Do I need expensive subscriptions?', 'Not necessarily. Cost depends on tools and usage. Assess whether free tools are sufficient and what a tailored workflow would cost.'],
      ['What about customer confidentiality?', 'Establish which data can be shared, access permissions and safe handling. Do not automatically upload sensitive information; assess suitable alternatives.'],
      ["What if I'm not technical?", 'The training starts with your work and is adapted to your level.'],
      ['How can I tell whether an AI promise is realistic?', 'Define the task, output and quality checks. AI alone does not guarantee time savings.'],
      ['What if I need help rather than a course?', 'Request specific advice or implementation, depending on the problem.'],
    ],
    finalHeading: "What's the one task you hate doing?",
    finalParagraph: 'Tell us about it — or start with the anonymous questionnaire — and together we will find whether and how AI can help.',
    finalCta: "Let's talk about your business",
    spot: 'notebook',
  },
  {
    pathId: 'research',
    slug: 'ai-research',
    navLabel: 'AI for Research',
    title: 'AI Research and Knowledge Management',
    metaDescription: 'Learn to use AI for research, document analysis, source verification and reporting. Practical examples and a personal learning path.',
    h1: 'Research with AI. Evidence you can verify.',
    h1Accent: 'Evidence you can verify.',
    hero: [
      'Turn a real question, documents and sources into a repeatable investigation you can defend.',
    ],
    secondaryCta: { label: 'View the learning plan', href: '#education' },
    useCasesHeading: 'What does it look like in practice?',
    useCasesIntro: 'Four familiar research situations — and what happens when AI enters the process. Each example also states what stays in your hands.',
    situations: [
      {
        situation: 'A consultant evaluates vendors or options',
        aiWorkflow: 'Define research questions, find sources and produce a structured comparison.',
        humanResponsibility: 'Verify current details against sources and actual needs.',
      },
      {
        situation: 'A manager receives lengthy project documents',
        aiWorkflow: 'Summarize permitted documents, extract decisions and flag unanswered questions.',
        humanResponsibility: 'Verify quotations, commitments and uncertainty before deciding.',
      },
      {
        situation: 'A researcher or learner explores a complex topic',
        aiWorkflow: 'Create a topic map, connect sources and formulate follow-up questions.',
        humanResponsibility: 'Assess reliability and bias; avoid unsupported claims.',
      },
      {
        situation: 'A team works with recurring reports and spreadsheets',
        aiWorkflow: 'Produce summaries, compare trends and create a findings table.',
        humanResponsibility: 'Verify calculations, units and interpretation; handle data appropriately.',
      },
    ],
    explorer: {
      heading: 'Before you start researching',
      text: 'Four questions worth answering before opening an AI tool:',
      items: ['What is the research question?', 'Which sources are available?', 'What needs verification?', 'What is the intended output?'],
      ctaLabel: 'See the research training path',
      href: '#education',
    },
    routesHeading: 'Choose how to move forward',
    routes: [
      {
        icon: 'choose-tool',
        title: 'Learn to do it yourself',
        text: 'A personal ten-lesson training path, working on your actual research.',
        ctaLabel: 'See the training path',
        href: '#education',
      },
      {
        icon: 'repeatable',
        title: 'Build a proper information workflow',
        text: 'If the problem is a repeating work process — an automation or tool can handle it.',
        ctaLabel: 'Automation service',
        href: '/services/automation',
      },
      {
        icon: 'bandage',
        title: 'Stuck on something specific?',
        text: 'A tool that misbehaves or a focused question in your research workflow — solve it together in one call.',
        ctaLabel: 'Help calls',
        href: '/services/help-calls',
      },
    ],
    proofHeading: 'Go deeper',
    proofNote: 'AI can invent sources and err with full confidence. Good AI-assisted research requires human verification — which is exactly why it is also useful.',
    proofLinks: [
      { label: 'How much does a token really cost', href: '/posts/how-much-does-a-token-cost' },
      { label: 'A free model that runs locally — privacy included', href: '/posts/free-ai-model-slow-great-result' },
      { label: 'Working with a coding agent and rotating models', href: '/posts/pi-coding-agent-ai-agent-harness-local-models' },
      { label: 'How to spot false AI promises', href: '/posts/how-to-spot-false-ai-promises' },
    ],
    faqHeading: 'Questions about AI-assisted research',
    faqs: [
      ['Does AI replace independent research?', 'No. It assists discovery, summarization and organization; the researcher remains responsible for sources and conclusions.'],
      ['How do I know an answer is based on a real source?', 'Request sources, open the documents, compare claims, and mark uncertainty.'],
      ['Can I work with PDFs and documents?', 'Yes, depending on the tool and files you are permitted to share. We practice organizing information and asking source-based questions.'],
      ['What about data and charts?', 'AI can assist analysis and visualization, but calculations, units and assumptions require verification.'],
      ['Do I need a technical background?', 'No. Training adapts to the type of research and skill level.'],
      ['Can I work on my own project?', 'Yes, using suitable documents and information you are authorized to use.'],
    ],
    finalHeading: 'What question are you trying to answer?',
    finalParagraph: 'Tell us about the topic you are researching or the pile of documents waiting for you, and we will examine together how AI can help without compromising quality.',
    finalCta: "Let's talk about your research",
    spot: 'signpost',
  },
  {
    pathId: 'marketing',
    slug: 'ai-marketing',
    navLabel: 'AI for Marketing',
    title: 'AI Marketing — Content, SEO and Campaigns',
    metaDescription: 'Learn to use AI for audience research, copy, visual content, video, SEO and campaign planning. Practical examples and a personal training path.',
    h1: 'Start with your message, not more content.',
    h1Accent: 'not more content.',
    hero: [
      'Turn original thinking into a marketing workflow that fits your brand and can be measured.',
    ],
    secondaryCta: { label: 'View the learning plan', href: '#education' },
    useCasesHeading: 'What does it look like in practice?',
    useCasesIntro: 'Four familiar marketing situations — and what happens when AI enters the process. Each example also states what stays in your hands.',
    situations: [
      {
        situation: 'A business wants to reach a relevant audience',
        aiWorkflow: 'Research customer questions, sources, topics and messaging; create a brief.',
        humanResponsibility: 'Verify research and distinguish evidence from assumptions.',
      },
      {
        situation: 'A team has existing posts or content assets',
        aiWorkflow: 'Repurpose a core post into social versions, script and distribution plan.',
        humanResponsibility: 'Edit for brand voice, accuracy and copyright.',
      },
      {
        situation: 'A business owner needs visual assets',
        aiWorkflow: 'Develop a direction, generate example images and adapt formats.',
        humanResponsibility: 'Verify brand fit and usage rights.',
      },
      {
        situation: 'A marketer wants to improve SEO or campaigns',
        aiWorkflow: 'Research topics, create a content brief and analyze performance data.',
        humanResponsibility: 'Verify volumes and metrics, review claims before publication, decide budgets.',
      },
    ],
    explorer: {
      heading: 'Before you produce content',
      text: 'Four questions worth answering before opening an AI tool:',
      items: ['What is the goal of the content?', 'Who is the audience you are addressing?', 'Which channels do you use?', 'Which content assets do you already have?'],
      ctaLabel: 'See the marketing training path',
      href: '#education',
    },
    routesHeading: 'Choose how to move forward',
    routes: [
      {
        icon: 'choose-tool',
        title: 'Learn to do it yourself',
        text: 'A personal ten-lesson training path, working on your actual marketing.',
        ctaLabel: 'See the training path',
        href: '#education',
      },
      {
        icon: 'next-step',
        title: 'Need focused advice?',
        text: 'If you need help with execution rather than training — let us examine what fits together.',
        ctaLabel: 'Get in touch',
        href: '/contact',
      },
      {
        icon: 'bandage',
        title: 'Stuck on something specific?',
        text: 'A tool that misbehaves or a focused question — solve it together in one call.',
        ctaLabel: 'Help calls',
        href: '/services/help-calls',
      },
    ],
    proofHeading: 'Go deeper',
    proofNote: 'AI produces copy easily — but the message, accuracy and brand voice stay with you. Unreviewed publishing can be costly.',
    proofLinks: [
      { label: 'The technical SEO checklist', href: '/posts/technical-seo-checklist' },
      { label: 'Technical SEO guide for developers and site builders', href: '/posts/technical-seo-guide' },
      { label: 'How to spot false AI promises', href: '/posts/how-to-spot-false-ai-promises' },
      { label: 'How much does a token really cost', href: '/posts/how-much-does-a-token-cost' },
    ],
    faqHeading: 'Questions about marketing with AI',
    faqs: [
      ['Can AI write all my content?', 'It can assist briefs, ideas and drafts; a human editor remains responsible for the message, accuracy, brand voice and outcome.'],
      ['Do I need design experience?', 'Not necessarily. We use existing assets and visual direction, without turning this into a separate design course.'],
      ['Does it include SEO?', 'Yes, search intent, content structure and quality checks. No ranking guarantee.'],
      ['Will we also learn video and audio?', 'Yes, at a level suited to the marketing workflow, including planning and scripts.'],
      ['Will AI publish everything automatically?', 'We design controlled workflows. Publications and budgets require suitable approval.'],
      ['What will I have at the end?', 'A practical campaign plan and example assets suited to a real goal and ready for further work.'],
    ],
    finalHeading: 'What is your marketing challenge right now?',
    finalParagraph: 'Tell us what you are trying to achieve — more content, a sharper audience or order in the channels — and we will examine together where AI genuinely helps.',
    finalCta: "Let's talk about your marketing",
    spot: 'balloon',
  },
  {
    pathId: 'web-development',
    slug: 'ai-web-development',
    navLabel: 'AI Web Development',
    title: 'Building Websites with AI — Vibe Coding and CMS',
    metaDescription: 'Learn to build websites with AI, plan and verify code, use Git, integrate a CMS and prepare your site for publishing and independent maintenance.',
    h1: 'Build with AI. Own what happens after launch.',
    h1Accent: 'Own what happens after launch.',
    hero: [
      'Learn to specify, build, edit and maintain a small site or prototype without relying on one tool or vendor.',
    ],
    secondaryCta: { label: 'View the learning plan', href: '#education' },
    useCasesHeading: 'What does it look like in practice?',
    useCasesIntro: 'Four familiar website-building situations — and what happens when AI enters the process. Each example also states what stays in your hands.',
    situations: [
      {
        situation: 'A business owner starts a brochure website',
        aiWorkflow: 'Define requirements, prepare the structure and create an initial page with AI tools.',
        humanResponsibility: 'Verify goals, content, mobile experience and accessibility before publishing.',
      },
      {
        situation: 'A designer builds a Vibe Coding prototype',
        aiWorkflow: 'Generate an initial interface, break it into components and improve responsiveness.',
        humanResponsibility: 'Review design, behavior and code quality — never accept the first result.',
      },
      {
        situation: 'An AI-built website lacks a content management system',
        aiWorkflow: 'Define a content model and assess suitable CMS integration.',
        humanResponsibility: 'Decide architecture, permissions, backups and maintenance.',
      },
      {
        situation: 'An existing website needs publishing or migration',
        aiWorkflow: 'Plan checks, Git, redirects, SEO and a structured deployment process.',
        humanResponsibility: 'Verify backups, environment, secrets and production configuration before changes.',
      },
    ],
    explorer: {
      heading: 'Before you start building',
      text: 'Questions worth answering before opening a building tool:',
      items: ['Does the website need a CMS?', 'Who will update content?', 'Does it need forms, a database or payments?', 'How will you manage versions?'],
      ctaLabel: 'See the web development training path',
      href: '#education',
    },
    routesHeading: 'Choose how to move forward',
    routes: [
      {
        icon: 'choose-tool',
        title: 'Learn to do it yourself',
        text: 'A personal ten-lesson training path, working on your actual project.',
        ctaLabel: 'See the training path',
        href: '#education',
      },
      {
        icon: 'landing',
        title: 'Need a website built for you?',
        text: 'If you want a professional result without learning code — let us talk about full delivery.',
        ctaLabel: 'Website service',
        href: '/services/websites',
      },
      {
        icon: 'bandage',
        title: 'Stuck on something specific?',
        text: 'A Vibe Coding project that broke, a deploy that fails — solve it together in one call.',
        ctaLabel: 'Help calls',
        href: '/services/help-calls',
      },
    ],
    proofHeading: 'Go deeper',
    proofNote: 'AI tools write code fast — but without versions, backups and checks, one fix can erase hours of work. Understanding is part of the product.',
    proofLinks: [
      { label: 'How to leave WordPress the right way', href: '/posts/escaping-wordpress' },
      { label: 'What is a website specification and why it matters', href: '/posts/what-is-a-website-specification' },
      { label: 'Ten things every vibe coder should know', href: '/posts/10-things-every-vibe-coder-should-know' },
      { label: 'Visual website builders vs real code', href: '/posts/vibe-coding-visual-website-builders' },
      { label: 'Site migration estimator tool', href: '/tools/site-move' },
    ],
    faqHeading: 'Questions about building websites with AI',
    faqs: [
      ['Can I start without coding experience?', 'Yes. We adapt the project scope and cover fundamentals while working.'],
      ['Can AI really build an entire website?', 'It can help build one, but requirements, quality assurance, security and maintenance still matter.'],
      ['Will we learn to connect a CMS?', 'Yes. We learn when a CMS is needed and how to plan or connect an appropriate one.'],
      ['Why do I need Git?', 'To preserve versions, verify changes and recover from problems.'],
      ['What about domains, publishing and SEO?', 'We learn how to prepare for publishing and test the site, using relevant infrastructure.'],
      ['Will I have a finished website?', 'The goal is a small website or functional prototype according to scope. A complex project may require additional time.'],
    ],
    finalHeading: 'What would you like to build?',
    finalParagraph: 'Tell us about the idea or the stuck website — and we will examine together whether learning to build it yourself is the right step, or whether it is a job for professional delivery.',
    finalCta: "Let's talk about your project",
    spot: 'elevator',
  },
];

const EN_UI: HubLocaleCopy['ui'] = {
  aiWorkflowLabel: 'How AI helps',
  humanLabel: 'What stays with you',
  lessonsHeading: 'What we\'ll build together in ten sessions',
  lessonLabel: 'Lesson',
  outcomeLabel: 'Outcome',
  forWhomLabel: 'Who it is for',
  deliverableLabel: 'Final deliverable',
  priceLabel: 'Path price',
  firstLessonLabel: 'First lesson',
  creditNote: 'If you continue with the full path, the first lesson counts as lesson 1 of 10 and the payment is credited toward the full price.',
  balanceNote: (balance) => `Balance after the first lesson: ${balance}.`,
  viewPlanCta: 'View the training plan',
  lessonsCountLabel: '10 one-hour online lessons',
  pathBreadcrumbLabel: 'Training path',
  heroFacts: ['60 minutes, one-to-one online', 'On a real task of yours', 'No obligation to continue'],
  heroNotes: ['one hour, one-on-one', 'we work on your real work', 'the recording and summary stay with you'],
  portraitAlt: 'Isaac, your teacher, at his laptop',
};

const EN_OVERVIEW: HubLocaleCopy['overview'] = {
  title: 'AI Training for Professionals and Businesses | isaaac/ai Education',
  metaDescription: 'Four practical AI training paths: research, business, marketing and web development. Ten personal sessions and a tailored project, with a first lesson for 150 ILS.',
  kicker: 'isaaac/ai Education',
  h1: 'Learn AI through your own work.',
  h1Accent: 'through your own work.',
  hero: [
    'Four personal paths built around the work you actually do. Bring a real task to your first one-to-one session, and leave with a way to continue independently.',
  ],
  primaryCta: 'Request a first session — ₪150',
  secondaryCta: { label: 'Explore the four paths', href: '#paths' },
  pathsHeading: 'Four paths',
  howItWorksHeading: 'How it works',
  howItWorksSteps: [
    { title: 'Choose a focus', text: 'Research, business, marketing or web development — according to your professional goal. Not sure? We can figure it out in the first lesson.' },
    { title: 'Start with a 150 ILS first lesson', text: 'A practical one-hour Zoom session where we define a goal and work on a real task, with no commitment to the full path.' },
    { title: 'Continue with nine more lessons', text: 'If it fits — the first lesson counts as lesson 1 of 10 and the payment is credited toward the full price.' },
  ],
  firstLessonHeading: 'The first lesson',
  firstLessonText: [
    "Bring one task. We'll understand the problem, try a practical AI-assisted approach together and agree what makes sense next. 60 minutes, one-to-one over Zoom. ₪150, with no commitment to the full path.",
    'If you decide to continue, the lesson counts as the first of ten and the payment is credited toward the full price. Every session is recorded — you get access to your own private YouTube channel with all the recordings and a prepared summary of each lesson.',
  ],
  firstLessonCta: 'Request a first session — ₪150',
  pathSelectorLabel: 'Path you are interested in',
  unsureLabel: 'Not sure yet',
  faqHeading: 'Common questions about the training',
  faqs: [
    ['Is the training personal?', 'Yes. The initial program is for one-to-one sessions tailored to your work, experience and goals.'],
    ['Do I need AI experience?', 'No. We can start with the basics, or adapt the sessions to more advanced use if you already work with AI.'],
    ['How do I choose the right path?', 'Choose according to your professional goal: research, business operations, marketing or website development. If unsure, we can decide together during the first lesson.'],
    ['What happens in the first lesson?', 'We define a goal, work on a practical task and identify a suitable direction. The first lesson costs 150 ILS, with no commitment to the full path.'],
    ['How do sessions take place?', 'Sessions are held online only, over Zoom. Each session is one hour long and can be scheduled at times that suit you.'],
    ['Are sessions recorded?', 'Yes. Every session is recorded, and you get access to your own private YouTube channel with all the recordings, plus a prepared summary of each lesson — so you can revisit the material anytime.'],
    ['What is the cancellation policy?', 'You can cancel or reschedule a session up to 24 hours before it starts. Later cancellations or no-shows are charged in full.'],
    ['Is the 150 ILS added to the course price?', 'No. If you continue, it counts as the first of ten lessons, and the payment is credited against the full path price.'],
    ['Will I need to pay for AI tools?', 'Not necessarily. We choose tools according to needs and availability. If paid software is required, we discuss the cost and alternatives in advance. Third-party subscriptions are not automatically included in the training price.'],
    ['Can I work on a project from my business?', 'Yes. Real work is central to the approach, when practical. Before using business or customer information, we determine what you are allowed to share with AI tools.'],
    ['Does Web Development cover CMS?', 'Yes. We explore when a CMS is needed, separation of code and content, and planning or connecting a suitable CMS. Scope depends on project and technology.'],
    ['Will I have a finished website or system at the end?', 'The goal is a practical result suited to ten lessons. Web Development can end with a small website or functional prototype. A complex system may require additional time.'],
    ['Is training limited to one AI tool?', 'No. We focus on workflows and choosing appropriate tools. Tools evolve, so we teach methods that transfer as tools change.'],
    ['What if I need professional services instead of training?', 'isaaac/ai also offers verified website, development, consulting and automation services. You can learn to do the work or ask for assistance with implementation.'],
  ],
  implementationHeading: 'Prefer to have it done for you?',
  implementationText: 'Training teaches you to do the work yourself. If what you need is a finished result — these are the relevant services:',
  implementationLinks: [
    { label: 'Websites', href: '/services/websites' },
    { label: 'Automation', href: '/services/automation' },
    { label: 'Custom development', href: '/services/custom-development' },
  ],
  academia: {
    heading: 'AI workshops for academia: a system of work for faculties, administrators and researchers',
    bullets: [
      'Literature reviews, article summaries and careful source verification',
      'Organizing the workspace: knowledge, documents and teaching materials',
      'Writing and editing academic texts with human control',
      'Analyzing information as a basis for administrative decisions',
      'A steady workflow that stays with you after the workshop',
    ],
    paragraphs: [
      'The workshop fits faculties and departments in a group format, and researchers and administrators in one-on-one guidance. We work on the participants’ real materials — papers, syllabi, research data — so what remains is a way of working, not just impressions.',
      'I come from teaching: I taught at John Bryce College, and online I have guided both individuals and groups in working with AI and building workflows. That is why the emphasis is not on demonstrating tools but on changing how daily work gets done — with source checking and human review that meet an academic standard.',
    ],
  },
  relatedHeading: 'Subject pages',
};

export const EDUCATION_EN: HubLocaleCopy = {
  paths: EN_PATHS,
  hubs: EN_HUBS,
  ui: EN_UI,
  overview: EN_OVERVIEW,
};

export const getEducationCopy = (locale: Locale): HubLocaleCopy =>
  locale === 'he' ? EDUCATION_HE : EDUCATION_EN;

export const getSubjectHub = (slug: string, locale: Locale): SubjectHub | undefined =>
  getEducationCopy(locale).hubs.find((hub) => hub.slug === slug);

export const getEducationPath = (pathId: PathId, locale: Locale): EducationPath =>
  getEducationCopy(locale).paths[pathId];

export const EDUCATION_SUBJECT_SLUGS = ['ai-research', 'ai-for-business', 'ai-marketing', 'ai-web-development'] as const;
