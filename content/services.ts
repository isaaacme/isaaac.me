import type { SpotName } from '@/site/spots';
import type { BulletIconName, ServiceDiagramName } from '@/site/service-diagrams';

export type ServiceSection = {
  heading: string;
  bullets?: string[];
  paragraphs?: string[];
  /** Optional inline link rendered after the paragraphs. */
  link?: { label: string; href: string };
  /** Hand-drawn diagram scene rendered beside the section. */
  diagram?: ServiceDiagramName;
  /** Per-bullet sketch icons, aligned with `bullets` by index. */
  bulletIcons?: BulletIconName[];
  /** Business-type need cards, rendered as a grid. */
  cards?: { icon: BulletIconName; title: string; text: string }[];
  /** In-page anchor id. */
  id?: string;
  /** Work areas, rendered as a definition list. */
  areas?: { title: string; text: string; icon?: BulletIconName }[];
  /** Priced session packages. */
  packages?: ServicePackage[];
  /** Renders the booking embed (TidyCal) with a contact fallback. */
  booking?: { fallback: string; fallbackCta: string };
  /** Renders the tool logo strip after the section body. */
  logos?: boolean;
  /** Question/answer pairs, also emitted as FAQPage JSON-LD. */
  faqs?: [string, string][];
};

export type ServicePackage = {
  name: string;
  price: string;
  fit: string;
  points: string[];
  cta: string;
};

export type ServicePage = {
  slug: string;
  navLabel: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  primaryCta: string;
  /** Hero CTA target; defaults to the contact page. In-page anchors start with '#'. */
  primaryHref?: string;
  secondaryCta?: { label: string; href: string };
  /** Bottom-of-viewport booking bar, shown once the visitor scrolls past the top. */
  stickyCta?: { text: string; cta: string; href: string };
  sections: ServiceSection[];
  finalHeading: string;
  finalParagraph: string;
  finalCta: string;
  relatedHeading: string;
  spot: SpotName;
};

export const SERVICES_HE: ServicePage[] = [
  {
    slug: 'websites',
    navLabel: 'בניית אתרים',
    title: 'בניית אתרים לעסקים קטנים — עיצוב ובנייה מותאמת',
    metaDescription:
      'בניית אתרים לעסקים קטנים עם עיצוב מותאם, מערכת ניהול נוחה ותשתית SEO תקינה. מתחילים בהבנת העסק, מגדירים היקף עבודה מראש ומתקדמים עד ההשקה.',
    h1: 'אתר שמסביר את העסק ומקל על אנשים לפנות',
    intro: [
      'אני יצחק פלדמן — מעצב ומפתח. אני בונה אתרים שעוזרים לאנשים להבין מה אתם מציעים, לראות את העבודה שלכם ולדעת איך להתקדם.',
      'בין שמתחילים מאפס ובין שהאתר הקיים כבר לא מתאים לעסק, מתחילים מהמטרה: למי האתר מיועד, מה חשוב להסביר ומה תרצו שהמבקרים יעשו.',
    ],
    primaryCta: 'בואו נדבר על האתר שלכם',
    sections: [
      {
        heading: 'מה אפשר לבנות יחד?',
        bulletIcons: ['storefront', 'portfolio', 'landing', 'shop', 'redesign'],
        bullets: [
          'אתר תדמית לעסק או לשירות',
          'תיק עבודות',
          'עמוד נחיתה למוצר או להצעה',
          'חנות מקוונת',
          'עיצוב ובנייה מחדש של אתר קיים',
        ],
        paragraphs: [
          'העבודה יכולה לכלול אפיון, מבנה תוכן, חוויית משתמש, עיצוב, פיתוח וליווי בהשקה. לפני שמתחילים, מגדירים בהצעה מה כלול ומה תקבלו.',
        ],
        link: { label: 'ככה בוחרים ספק לאתר ב־2026', href: '/posts/how-to-choose-a-website-vendor-2026' },
      },
      {
        heading: 'איזה אתר מתאים לסוג העסק שלכם?',
        cards: [
          {
            icon: 'scheduling',
            title: 'עסקי שירות בתיאום תורים',
            text: 'קוסמטיקאיות, מאמנים, מטפלים ויועצים — האתר צריך להפוך ביקור לתור: תיאום אונליין בלי טלפון, תזכורות שמפחיתות ביטולים, ותשובות מוכנות לשאלות שחוזרות.',
          },
          {
            icon: 'digital',
            title: 'עסקים דיגיטליים לגמרי',
            text: 'מוצרים דיגיטליים, קורסים וסטארטאפים — האתר צריך להסביר במהירות מה מקבלים ולמה זה שווה: עמוד ממוקד, הוכחות וקריאה ברורה לפעולה, בתשתית שקל לשנות כשהמוצר מתפתח.',
          },
          {
            icon: 'local',
            title: 'עסקים מקומיים וחנויות',
            text: 'חנויות, מסעדות וקליניקות — צריכים להימצא באזור שלהם: נוכחות נכונה במפות ובחיפוש המקומי, שעות פתיחה, טלפון בלחיצה אחת וביקורות — האתר עובד יחד עם פרופיל העסק בגוגל.',
          },
        ],
        paragraphs: ['העסק שלכם בנתניה? אפשר גם להיפגש בעיר ולדבר על האתר פנים אל פנים.'],
        link: { label: 'בניית אתרים לעסקים בנתניה', href: '/locations/netanya' },
      },
      {
        heading: 'איך מתקדמים?',
        diagram: 'process',
        paragraphs: [
          'משוחחים על העסק ועל הצורך, מגדירים היקף עבודה ומתקדמים דרך עיצוב ופיתוח, עם נקודות ברורות למשוב ולאישור.',
        ],
        link: { label: 'לצפייה בפרויקטים', href: '/projects' },
      },
      {
        heading: 'יוצאים מוורדפרס?',
        paragraphs: [
          'אם האתר הקיים בנוי על וורדפרס ומתחיל להרגיש כבד, איטי או יקר לתחזוקה — אפשר לעבור לטכנולוגיה מודרנית בלי לאבד את הדירוגים בגוגל. ההגירה כוללת שימור כתובות והפניות מסודרות, העברת תוכן ובדיקת אינדוקס אחרי המעבר.',
        ],
        link: { label: 'מדריך: איך יוצאים מוורדפרס נכון', href: '/posts/escaping-wordpress' },
      },
      {
        heading: 'שאלות נפוצות',
        faqs: [
          ['כמה עולה לבנות אתר לעסק קטן?', 'אין מחירון אחד, כי ההבדלים בין אתרים גדולים: אתר תדמית ממוקד עולה פחות מחנות מקוונת או אתר עם מערכת הזמנות. לכן העבודה מתחילה בהצעה שמגדירה את ההיקף והמחיר מראש — אתם יודעים בדיוק מה מקבלים ובכמה, בלי הפתעות באמצע.'],
          ['כמה זמן לוקח לבנות אתר?', 'תלוי בהיקף ובזמינות התוכן. אתר תדמית ממוקד יכול לקחת שבועות ספורים מרגע שהתוכן מוכן; פרויקטים מורכבים יותר לוקחים יותר זמן. בהצעה מוגדר לוח זמנים עם נקודות ברורות למשוב ולאישור.'],
          ['האם אוכל לעדכן את האתר בעצמי?', 'כן. האתר נבנה עם מערכת ניהול תוכן שמאפשרת לערוך טקסטים, תמונות ודפים בלי לפנות למפתח בכל שינוי קטן. אם תרצו, אפשר גם לקבל הדרכה קצרה על הניהול או ליווי שוטף.'],
          ['מי הבעלים של האתר?', 'אתם. הדומיין והתוכן רשומים על שמכם, ובסוף הפרויקט אתם מקבלים גישה מלאה לכל הרכיבים. אין נעילה לספק — אם יום אחד תרצו לעבוד עם מישהו אחר, הכל אצלכם.'],
          ['האם האתר יהיה מותאם לנייד?', 'כן. העיצוב והבנייה רספונסיביים ונבדקים בגדלי מסך שונים, כי רוב המבקרים מגיעים מהטלפון.'],
          ['מה עם SEO?', 'כל אתר נבנה עם תשתית SEO טכנית תקינה: מבנה כותרות, מהירות טעינה, מטא תגיות, מפת אתר וחיבור ל-Search Console. קידום שוטף הוא עבודה נפרדת — וגם עליה אפשר לדבר.'],
          ['מה קורה אחרי שהאתר עולה לאוויר?', 'אתם יכולים לתחזק לבד דרך מערכת הניהול, לבקש עדכונים נקודתיים, או להסכים על ליווי שוטף. השקה היא לא סוף היחסים אלא תחילתם.'],
        ],
        link: { label: 'רשימת הבדיקות הטכנית שכל אתר צריך לעבור', href: '/posts/technical-seo-checklist' },
      },
    ],
    finalHeading: 'מה האתר שלכם צריך לעשות?',
    finalParagraph: 'שלחו קישור לאתר הקיים, או כתבו בקצרה מה תרצו לבנות. משם נמצא נקודת התחלה.',
    finalCta: 'בואו נדבר על האתר שלכם',
    relatedHeading: 'אפשר גם לפשט את העבודה שמאחורי האתר',
    spot: 'launch',
  },
  {
    slug: 'custom-development',
    navLabel: 'פיתוח מותאם',
    title: 'פיתוח SaaS ותוכנה בהתאמה אישית',
    metaDescription:
      'פיתוח SaaS ותוכנה בהתאמה אישית עם יצחק פלדמן: MVP לרעיון, כלי פנימי לצוות, פורטל ללקוחות או דשבורד. מתחילים בגרסה הקטנה שמוכיחה ערך ומתקדמים באיטרציות.',
    h1: 'כשהכלי שצריך לא קיים, בונים אותו',
    intro: [
      'לפעמים התשובה לא נמצאת במדף: התהליך שלכם מיוחד, הרעיון חדש, או שהכלים הקיימים פשוט לא מתאימים למה שאתם צריכים.',
      'אני מעצב ומפתח מוצרי תוכנה קטנים ומדויקים — MVP, כלי פנימי, פורטל ללקוחות או מערכת שמרכזת את העבודה. מתחילים בגרסה הקטנה שמוכיחה ערך, ומתקדמים לפי שימוש אמיתי.',
    ],
    primaryCta: 'בואו נדבר על מה לבנות',
    sections: [
      {
        heading: 'מה אפשר לבנות יחד?',
        bulletIcons: ['digital', 'organize', 'key', 'scheduling', 'tracking'],
        bullets: [
          'MVP או מוצר SaaS לבדיקת רעיון',
          'כלי פנימי שמרכז את עבודת הצוות',
          'פורטל או אזור אישי ללקוחות',
          'מערכת הזמנות, תורים או ניהול שמותאמת לתהליך',
          'דשבורד שמחבר נתונים ממקורות שונים',
        ],
        paragraphs: [
          'העבודה יכולה לכלול אפיון, חוויית משתמש, עיצוב, פיתוח, השקה וליווי אחרי העלייה לאוויר. לפני שמתחילים, מגדירים בהצעה מה כלול ומה תקבלו.',
        ],
      },
      {
        heading: 'מתי פיתוח מותאם הוא התשובה — ומתי לא?',
        cards: [
          {
            icon: 'choose-tool',
            title: 'כשכלי מדף כמעט מתאים',
            text: 'אם כלי קיים מכסה את רוב הצורך, נכון להתחיל ממנו או לחבר אותו באוטומציה. פיתוח מותאם משתלם כשהפער נמצא בלב התהליך, לא בשוליים.',
          },
          {
            icon: 'repeatable',
            title: 'כשהתהליך עצמו הוא הערך',
            text: 'אם הדרך שאתם עובדים בה היא ההבדל — מתודולוגיה משלכם או שירות ייחודי — כלי שנבנה סביבה שומר עליה, במקום שכלי זר יכתיב לכם איך לעבוד.',
          },
          {
            icon: 'next-step',
            title: 'כשצריך לבדוק רעיון',
            text: 'לפני השקעה גדולה בונים גרסה קטנה שאפשר להעמיד מול משתמשים אמיתיים. מה שלומדים ממנה שווה יותר מכל תוכנית על הנייר.',
          },
        ],
        paragraphs: ['לא בטוחים? זו בדיוק השיחה שכדאי לעשות בהתחלה.'],
        link: { label: 'מתי אוטומציה פשוטה מספיקה', href: '/services/automation' },
      },
      {
        heading: 'איך מתקדמים?',
        diagram: 'process',
        paragraphs: [
          'מבינים את הצורך או הרעיון, מגדירים את הגרסה הקטנה ביותר שמוכיחה ערך ובונים אותה באיטרציות קצרות, עם נקודות ברורות למשוב ולאישור.',
          'העבודה עם סוכני קוד מקצרת משמעותית את זמני הפיתוח, אבל כל החלטה — מבנה, עיצוב ומה נכנס ומה לא — נעשית איתכם ובשבילכם. אחרי ההשקה מחליטים יחד מה מרחיבים ומה מוותרים עליו, לפי שימוש אמיתי.',
        ],
        link: { label: 'לצפייה בפרויקטים', href: '/projects' },
      },
    ],
    finalHeading: 'יש רעיון או תהליך שצריך כלי משלו?',
    finalParagraph: 'כתבו בקצרה מה הכלי או המוצר צריך לעשות ולמי. נבדוק יחד אם פיתוח מותאם הוא בכלל הצעד הנכון — ואם כן, מאיפה מתחילים.',
    finalCta: 'בואו נדבר על מה לבנות',
    relatedHeading: 'לפעמים התשובה פשוטה יותר',
    spot: 'results',
  },
  {
    slug: 'automation',
    navLabel: 'אוטומציה לעסק',
    title: 'אוטומציה של תהליכים עסקיים וכלים מותאמים',
    metaDescription:
      'אוטומציה של תהליכים עסקיים וכלים מותאמים עם יצחק פלדמן. ממפים עבודה ידנית חוזרת, בודקים את הכלים הקיימים ובונים פתרון לתהליך מוגדר.',
    h1: 'פחות עבודה ידנית שחוזרת על עצמה',
    intro: [
      'העתקת נתונים, מסמכים מפוזרים ומעקב ידני אחרי כל פנייה יכולים להפוך משימות פשוטות לעבודה מתמשכת.',
      'אני עוזר לזהות איפה העבודה נתקעת, ולבנות כלי או אוטומציה שמתאימים לתהליך שלכם.',
    ],
    primaryCta: 'בואו נבדוק מה אפשר לפשט',
    sections: [
      {
        heading: 'איפה אוטומציה יכולה לעזור?',
        diagram: 'machine',
        bulletIcons: ['form-collect', 'documents', 'tracking', 'transfer', 'reminder'],
        bullets: [
          'איסוף וסידור מידע מטפסים',
          'הכנת מסמכים ודוחות',
          'מעקב אחרי משימות, פניות וסטטוסים',
          'העברת מידע בין כלים קיימים',
          'תזכורות ומעקב אחרי המשך טיפול',
        ],
        paragraphs: [
          'לפני שבונים, בודקים מה הכלים הקיימים מאפשרים, איפה נדרשת בדיקה אנושית והאם בכלל כדאי להפוך את הפעולה לאוטומטית.',
        ],
      },
      {
        heading: 'מתחילים מתהליך אחד',
        diagram: 'loop',
        paragraphs: [
          'ממפים את השלבים הקיימים, בוחרים נקודת התחלה ומגדירים איך נדע שהפתרון מועיל. לפעמים נדרשת אוטומציה, לפעמים כלי קטן ולפעמים שינוי פשוט בדרך העבודה.',
        ],
        link: { label: 'כלי קצר להפוך בעיה למסמך הקשר', href: '/posts/field-guide-v2' },
      },
      {
        heading: 'איך נראה תהליך לפני ואחרי?',
        paragraphs: [
          'דוגמה לתהליך שמופיע אצל הרבה עסקים: פנייה נכנסת בטופס, מעתיקים אותה ידנית לגיליון, כותבים הצעת מחיר במסמך נפרד, שולחים במייל — ואז מנסים לזכור למי לחזור. אחרי סידור התהליך: הפרטים נאספים אוטומטית במקום אחד, מסמך ההצעה נפתח חצי־מוכן, ומי שלא קיבל מענה מופיע ברשימת מעקב.',
          'האוטומציה לא מחליפה שיקול דעת: כשצריך החלטה אנושית — אישור הצעה, תשובה ללקוח חריג, בדיקת תוכן רגיש — התהליך עוצר ומחכה לכם. ההיגיון פשוט: מכונה לחלקים שחוזרים, אדם להחלטות.',
        ],
        link: { label: 'איזו משימה כדאי לאטמט קודם?', href: '/posts/what-to-automate-first' },
      },
      {
        heading: 'לא חייבים להחליף את הכלים',
        bulletIcons: ['transfer', 'documents', 'tracking', 'reminder', 'form-collect'],
        bullets: [
          'דוא״ל ויומן שכבר בשימוש',
          'גיליונות וטבלאות קיימות',
          'טפסים ואיסוף פניות',
          'חשבוניות ומסמכים ללקוחות',
          'חיבור בין מערכות עם פלטפורמות אוטומציה כשמתאים',
        ],
        paragraphs: [
          'ברוב המקרים לא צריכים מערכת חדשה בכלל: מחברים את מה שכבר קיים — דואר, גיליונות, CRM או טפסים — ומוסיפים שכבה קטנה שמעבירה מידע ומזכירה במועד. כשהכלים הקיימים לא מספיקים, בונים כלי קטן וממוקד במקום לרכוש מערכת גדולה.',
        ],
      },
      {
        heading: 'שאלות נפוצות',
        faqs: [
          ['איך יודעים אם בכלל שווה לאטמט?', 'בודקים כמה זמן המשימה לוקחת וכמה פעמים היא חוזרת. משימה של עשר דקות פעם בחודש לא מצדיקה פיתוח; משימה שחוזרת כל יום אצל כמה אנשים — כן. השיחה הראשונה נועדה בדיוק לבדוק את זה, ואם אוטומציה לא משתלמת — אגיד את זה.'],
          ['כמה זה עולה?', 'אין מחירון קבוע, כי ההיקף משתנה: חיבור בין שני כלים קיימים שונה מכלי מותאם עם לוגיקה משלו. לכן מתחילים בהגדרת התהליך ובהצעה שקובעת היקף ומחיר מראש, בלי הפתעות באמצע.'],
          ['מה קורה כשאחד הכלים משתנה או מתקלקל?', 'כמו כל מערכת, אוטומציה דורשת תחזוקה קלה. התהליך נבנה כך שקל להבין ולתקן אותו, עם תיעוד קצר — ואפשר גם לתאם בדיקה תקופתית או ליווי שוטף אם צריך.'],
          ['האם AI חלק מהאוטומציה?', 'לא בהכרח. חלק מהתהליכים הם העברת מידע ותזכורות בלבד. כשיש טקסט לסכם, מסמכים לזהות או החלטות מורכבות — שם AI יכול לעזור, תוך שמירה על בדיקה אנושית של התוצרים.'],
        ],
      },
    ],
    finalHeading: 'איזו משימה אתם עושים שוב ושוב?',
    finalParagraph: 'ספרו מה אתם עושים ידנית, באילו כלים אתם משתמשים ואיפה התהליך מסתבך.',
    finalCta: 'בואו נבדוק מה אפשר לפשט',
    relatedHeading: 'עוד דרכים לשפר את העבודה',
    spot: 'proposal',
  },
  {
    slug: 'ai-training',
    navLabel: 'הדרכה והטמעת AI',
    title: 'הדרכה והטמעת AI לעסקים ולצוותים',
    metaDescription:
      'הדרכה והטמעת AI לבעלי עסקים וצוותים עם יצחק פלדמן: בחירת כלים, תרגול על משימות אמיתיות ובניית תהליך עבודה עם בדיקה אנושית. גם סדנת AI לפקולטות ולסגל אקדמי.',
    h1: 'ללמוד לעבוד עם AI דרך העבודה שלכם',
    intro: [
      'לא צריך להכיר כל כלי חדש. צריך להבין איפה AI יכול לעזור, איך לעבוד איתו ואיך לבדוק את התוצאה.',
      'אני מלווה בעלי עסקים, צוותים ואנשי אקדמיה בהיכרות מעשית עם כלי AI, דרך משימות שהם כבר עושים ביום־יום.',
    ],
    primaryCta: 'בואו נדבר על הדרכה מעשית',
    sections: [
      {
        heading: 'על מה אפשר לעבוד יחד?',
        diagram: 'dialogue',
        bulletIcons: ['choose-tool', 'prompt', 'writing', 'organize', 'repeatable'],
        bullets: [
          'בחירת כלי מתאים למשימה',
          'ניסוח הנחיות ומתן הקשר שימושי',
          'כתיבה, עריכה ובדיקה של תוכן',
          'סידור מידע והכנת מסמכים',
          'בניית תהליך עבודה שאפשר לחזור עליו ולבדוק',
        ],
        link: { label: 'לא בטוחים באיזה כלי להתחיל? נסו את שאלון ההתחלה', href: '/tools/ai-starter' },
      },
      {
        heading: 'עובדים על משימה אמיתית',
        diagram: 'cycle',
        paragraphs: [
          'בוחרים משימה מתוך העבודה שלכם, מתרגלים אותה יחד ובונים דרך עבודה שתוכלו להמשיך איתה בעצמכם.',
          'בדרך לומדים גם לזהות טעויות, לבדוק תוצרים ולהחליט איזה מידע מתאים לשתף עם הכלים.',
          'אפשר להתאים את הליווי לאדם אחד או לצוות. את התוכן, הפורמט וההיקף מגדירים לפי הצורך.',
        ],
        link: { label: 'איך נראית עבודה עם סוכן קוד ומודלים מתחלפים', href: '/posts/pi-coding-agent-ai-agent-harness-local-models' },
      },
      {
        id: 'academia',
        heading: 'סדנת AI לאקדמיה: שיטת עבודה לפקולטות, לדיקנים ולחוקרים',
        diagram: 'loop',
        bulletIcons: ['documents', 'organize', 'writing', 'choose-tool', 'repeatable'],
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
    ],
    finalHeading: 'במה הייתם רוצים להשתמש ב־AI?',
    finalParagraph: 'ספרו למי ההדרכה מיועדת ומהי משימה אחת שתרצו לבצע בצורה יעילה יותר.',
    finalCta: 'בואו נדבר על הדרכה מעשית',
    relatedHeading: 'מהלמידה אל הכלים והתהליכים',
    spot: 'talk',
  },
  {
    slug: 'help-calls',
    navLabel: 'שיחות עזרה טכנית',
    title: 'שיחת עזרה טכנית: AI, Vibe Coding, אתרים ואוטומציות',
    metaDescription:
      'נתקעתם עם כלי AI, פרויקט Vibe Coding, אתר או אוטומציה? קובעים שיחה של שעה עם יצחק פלדמן, משתפים מסך ופותרים יחד בזמן אמת. ₪150 לשיחה, וחבילות של 3 ו־5 שיחות.',
    h1: 'נתקעתם? פותרים את זה יחד, בשיחה אחת',
    intro: [
      'קובעים שעה, משתפים מסך ועובדים יחד על הבעיה עצמה: כלי AI שלא עושה מה שצריך, פרויקט Vibe Coding שנשבר, אתר שלא עולה או אוטומציה שלא רצה.',
      'בלי התכתבויות ארוכות ובלי ניחושים. אני עובד עם הכלים האלה כל יום, ובסוף השיחה יש פתרון או דרך ברורה אליו.',
    ],
    primaryCta: 'לקביעת שיחה',
    primaryHref: '#book',
    secondaryCta: { label: 'למחירים', href: '#pricing' },
    stickyCta: { text: 'נתקעתם? שיחת עזרה של שעה, מ־₪150', cta: 'לקביעת שיחה', href: '#book' },
    sections: [
      {
        heading: 'נשמע מוכר?',
        bulletIcons: ['bug', 'deploy-fail', 'transfer', 'search-drop', 'card', 'stack'],
        bullets: [
          'ה־AI כתב קוד, משהו נשבר, ואתם כבר שעתיים מבקשים ממנו לתקן את עצמו',
          'הפרויקט עובד אצלכם במחשב אבל לא עולה לאוויר: דיפלוי, דומיין או משתני סביבה',
          'שני כלים צריכים לדבר אחד עם השני, והחיבור פשוט לא עובד',
          'האתר איטי, נעלם מגוגל או מציג שגיאה, ולא ברור מאיפה להתחיל',
          'שילמתם על כלי AI ועדיין לא הצלחתם להכניס אותו לעבודה',
          'יש יותר מדי כלים, ואתם לא בטוחים מה באמת צריך',
        ],
        paragraphs: ['אם זה המצב, שיחה אחת היא הדרך הקצרה להתקדם.'],
      },
      {
        heading: 'במה עובדים בשיחה',
        areas: [
          {
            title: 'כלי AI וסוכנים',
            text: 'הגדרת ChatGPT ו־Claude לעבודה שלכם, Claude Code ו־Cursor, סוכנים, מודלים מקומיים, הנחיות ומסמכי הקשר.',
            icon: 'prompt',
          },
          {
            title: 'Vibe Coding שנתקע',
            text: 'פרויקטים מ־Lovable, Bolt או Cursor שנשברו, Git ו־GitHub, משתני סביבה, דיפלוי ל־Vercel או Dokploy ודומיין.',
            icon: 'code',
          },
          {
            title: 'אתרים',
            text: 'תקלות ב־WordPress, Webflow ו־Wix, מהירות, SEO טכני, Search Console, DNS ו־Cloudflare.',
            icon: 'landing',
          },
          {
            title: 'אוטומציות',
            text: 'תהליכים ב־Make, Zapier ו־n8n, וחיבורים בין הכלים שהעסק כבר משתמש בהם.',
            icon: 'repeatable',
          },
        ],
        link: { label: 'עשרה דברים שכל Vibe Coder צריך להכיר', href: '/posts/10-things-every-vibe-coder-should-know' },
        logos: true,
      },
      {
        heading: 'דוגמאות לשיחות',
        cards: [
          { icon: 'digital', title: 'אפליקציה מ־Lovable שלא עולה לאוויר', text: 'הבנייה הסתיימה, אבל הדיפלוי נכשל. עוברים יחד על הלוגים, מסדרים משתני סביבה ומחברים דומיין.' },
          { icon: 'prompt', title: 'Claude Code שמסתובב במעגלים', text: 'הסוכן מתקן ושובר שוב ושוב. בונים יחד AGENTS.md וסדר עבודה שמחזירים לו את ההקשר.' },
          { icon: 'landing', title: 'האתר נעלם מגוגל', text: 'בודקים ב־Search Console מה קרה: הפניות, robots, canonical או דפים שנמחקו, ומתקנים.' },
          { icon: 'transfer', title: 'טופס שלא מגיע ל־CRM', text: 'האוטומציה ב־Make או Zapier נשברה בשקט. מוצאים איפה הנתונים נעצרים ומחזירים את הזרימה.' },
          { icon: 'choose-tool', title: 'מודל מקומי במקום מנוי', text: 'מתקינים Ollama, בוחרים מודל שמתאים למחשב ומחברים אותו לכלים שאתם עובדים איתם.' },
          { icon: 'repeatable', title: 'סטאק לפרויקט חדש', text: 'לפני שמתחילים לבנות, בוחרים יחד כלים, אחסון ודרך עבודה שלא יחייבו להתחיל מחדש בעוד חודש.' },
        ],
      },
      {
        heading: 'איך שיחה נראית',
        diagram: 'screenshare',
        bulletIcons: ['scheduling', 'video', 'next-step'],
        bullets: [
          'קובעים מועד ומספרים בכמה מילים מה קרה ומה כבר ניסיתם',
          'בשיחה אתם משתפים מסך, ואנחנו עובדים על הבעיה יחד, בכלים ובקבצים שלכם',
          'בסוף יודעים מה תוקן, למה זה קרה ומה הצעד הבא',
        ],
      },
      {
        heading: 'מה יכול להשתבש כשממשיכים לבד',
        diagram: 'rescue',
        areas: [
          { title: 'מפתח API שדלף', text: 'מפתח שנשאר בקוד או עלה ל־GitHub פתוח לכל מי שמוצא אותו, והחשבון מגיע אחר כך.' , icon: 'key' },
          { title: 'עבודה שנדרסה', text: 'בלי Git, ניסיון תיקון אחד של ה־AI יכול למחוק שעות של עבודה בלי דרך חזרה.' , icon: 'undo' },
          { title: 'ירידה בגוגל אחרי שינוי', text: 'הפניות חסרות או דפים שנמחקו בעיצוב מחדש יכולים להעלים תנועה שנבנתה במשך שנים.' , icon: 'chart-down' },
          { title: 'אוטומציה שרצה פעמיים', text: 'טריגר כפול שולח ללקוחות אותו מייל פעמיים או יוצר רשומות כפולות במערכת.' , icon: 'duplicate' },
          { title: 'חשבון AI שמתנפח', text: 'סוכן שנתקע בלולאה, או מודל יקר מדי למשימה פשוטה, מעלים את העלות בלי שמרגישים.' , icon: 'coins' },
          { title: 'תיקון שמסתיר את הבעיה', text: 'ה־AI משתיק את השגיאה במקום לפתור אותה, והבעיה חוזרת כשהאתר כבר באוויר.' , icon: 'bandage' },
        ],
        paragraphs: ['רוב הדברים האלה לא נראים כמו תקלה עד שכבר מאוחר. בשיחה לא רק מתקנים את מה שנשבר, אלא גם בודקים שהם לא מחכים מעבר לפינה.'],
        link: { label: 'כמה באמת עולה טוקן', href: '/posts/how-much-does-a-token-cost' },
      },
      {
        id: 'pricing',
        heading: 'בוחרים את החבילה שמתאימה',
        paragraphs: ['כל שיחה היא שעה איתי, בווידאו עם שיתוף מסך, על הכלים והקבצים שלכם.'],
        packages: [
          {
            name: 'שיחה אחת',
            price: '₪150',
            fit: 'לבעיה אחת ממוקדת',
            points: ['שיחה של 60 דקות', 'עבודה ישירה על הכלים שלכם', 'לתקלה או לשאלה ספציפית'],
            cta: 'לקביעת שיחה',
          },
          {
            name: 'שלוש שיחות',
            price: '₪400',
            fit: 'לפרויקט שמתקדם בשלבים',
            points: ['שלוש שיחות של 60 דקות', 'מתקדמים בפרויקט גדול יותר לאורך כמה פגישות', 'חיסכון של ₪50 לעומת שיחות בודדות'],
            cta: 'לקביעת 3 שיחות',
          },
          {
            name: 'חמש שיחות',
            price: '₪700',
            fit: 'להקמה מלאה או לליווי צמוד',
            points: ['חמש שיחות של 60 דקות', 'הקמה של תהליך או כלי מההתחלה', 'חיסכון של ₪50 לעומת שיחות בודדות'],
            cta: 'לקביעת 5 שיחות',
          },
        ],
      },
      {
        id: 'book',
        heading: 'קובעים מועד',
        paragraphs: ['בוחרים חבילה ומועד שנוח לכם, ומקבלים אישור במייל עם כל הפרטים.'],
        booking: {
          fallback: 'ספרו לי בקצרה במה נתקעתם, ואחזור אליכם לתיאום מועד.',
          fallbackCta: 'לתיאום שיחה',
        },
      },
      {
        heading: 'שאלות נפוצות',
        faqs: [
          ['איך השיחה עובדת?', 'שיחת וידאו של שעה עם שיתוף מסך. אתם מראים את הבעיה, ואנחנו עובדים עליה יחד בזמן אמת, על הכלים והקבצים שלכם.'],
          ['צריך לתת לך סיסמאות או גישה לחשבונות?', 'בדרך כלל לא. רוב העבודה נעשית דרך שיתוף המסך שלכם, כשאתם נשארים בשליטה. אם בכל זאת צריך גישה, מחליטים על זה יחד ובאופן מוגבל.'],
          ['מה אם הבעיה לא נפתרת בשעה אחת?', 'הרבה בעיות נפתרות בשיחה אחת. כשהפרויקט גדול יותר, חבילה של 3 או 5 שיחות מאפשרת להתקדם בשלבים.'],
          ['צריך ידע טכני כדי להגיע לשיחה?', 'לא. מספיק להגיע עם הבעיה ועם גישה לכלים הרלוונטיים. אני מסביר כל צעד תוך כדי, כדי שתוכלו להמשיך גם לבד.'],
          ['מה ההבדל בין שיחת עזרה לפרויקט?', 'שיחת עזרה מיועדת לתקלה או לשאלה ספציפית, ואתם עובדים יחד איתי. אם צריך לבנות אתר, אוטומציה או הדרכה לצוות מההתחלה, מתאים יותר לדבר על פרויקט.'],
          ['השיחות בעברית?', 'כן, ואפשר גם באנגלית.'],
          ['אפשר לבטל או לזוז?', 'בטח. אם משהו משתבש, אפשר לבטל או להזיז בחינם עד 24 שעות לפני השיחה — החזר מלא או קרדיט, מה שנוח לך. אחרי זה השיחה כבר יורדת, כי הזמן שמור עבורך בכל מקרה.'],
          ['לכמה זמן השיחות בחבילה בתוקף?', 'חודשיים מיום הרכישה. טיפ: תאמו את השיחה הבאה כבר בסוף כל שיחה — ככה זה לא נשכח.'],
        ],
      },
    ],
    finalHeading: 'במה נתקעתם?',
    finalParagraph: 'קבעו שיחה למעלה, או כתבו לי בקצרה מה הבעיה ואחזור אליכם.',
    finalCta: 'כתבו לי',
    relatedHeading: 'כשצריך יותר משיחה אחת',
    spot: 'signpost',
  },
];


export const SERVICES_EN: ServicePage[] = [
  {
    slug: 'websites',
    navLabel: 'Websites',
    title: 'Website design and development for small businesses',
    metaDescription:
      'Website design and development for small businesses: custom design, an easy CMS and solid technical SEO, with the scope defined up front through to launch.',
    h1: 'A website that explains the business and makes it easy to get in touch',
    intro: [
      "I'm Isaac Feldman — a designer and developer. I build websites that help people understand what you offer, see your work, and know how to take the next step.",
      "Whether you're starting from scratch or the current site no longer fits the business, we start with the goal: who the site is for, what matters to explain, and what you want visitors to do.",
    ],
    primaryCta: "Let's talk about your website",
    sections: [
      {
        heading: 'What can we build together?',
        bulletIcons: ['storefront', 'portfolio', 'landing', 'shop', 'redesign'],
        bullets: [
          'A business or service website',
          'A portfolio',
          'A landing page for a product or offer',
          'An online store',
          'Redesign and rebuild of an existing site',
        ],
        paragraphs: [
          'The work can include definition, content structure, user experience, design, development and launch support. Before we start, the proposal defines what is included and what you will receive.',
        ],
        link: { label: 'How to choose a website vendor in 2026', href: '/posts/how-to-choose-a-website-vendor-2026' },
      },
      {
        heading: 'What does your type of business need?',
        cards: [
          {
            icon: 'scheduling',
            title: 'Appointment-based services',
            text: 'Cosmetologists, trainers, therapists and consultants — the site needs to turn a visit into a booking: online scheduling without a phone call, reminders that reduce no-shows, and ready answers to recurring questions.',
          },
          {
            icon: 'digital',
            title: 'Fully digital businesses',
            text: 'Digital products, courses and startups — the site must explain fast what you get and why it is worth it: a focused page, proof and a clear call to action, on infrastructure that is easy to change as the product evolves.',
          },
          {
            icon: 'local',
            title: 'Local and brick-and-mortar',
            text: 'Shops, restaurants and clinics — need to be found in their area: correct presence in maps and local search, opening hours, one-tap phone and reviews. The site works together with your Google Business Profile.',
          },
        ],
      },
      {
        heading: 'How do we move forward?',
        diagram: 'process',
        paragraphs: [
          'We talk about the business and the need, define a scope of work, and move through design and development with clear points for feedback and approval.',
        ],
        link: { label: 'See the projects', href: '/projects' },
      },
      {
        heading: 'Leaving WordPress?',
        paragraphs: [
          'If the current site is built on WordPress and starting to feel heavy, slow or expensive to maintain — you can move to modern technology without losing your Google rankings. The migration includes preserving URLs with proper redirects, moving content, and verifying indexing after the switch.',
        ],
        link: { label: 'Guide: how to leave WordPress the right way', href: '/posts/escaping-wordpress' },
      },
      {
        heading: 'Common questions',
        faqs: [
          ['How much does a small business website cost?', "There is no single price list, because websites differ widely: a focused business site costs less than an online store or a site with a booking system. That's why the work starts with a proposal that defines scope and price up front — you know exactly what you're getting and for how much, with no surprises mid-project."],
          ['How long does it take to build a website?', 'It depends on the scope and how ready your content is. A focused business site can take a few weeks once the content is in place; more complex projects take longer. The proposal includes a timeline with clear feedback and approval points.'],
          ['Can I update the site myself?', 'Yes. The site is built with a content management system that lets you edit texts, images and pages without calling a developer for every small change. If you like, you can also get a short walkthrough of the system or ongoing support.'],
          ['Who owns the website?', 'You do. The domain and content are registered in your name, and at the end of the project you receive full access to every component. No vendor lock-in — if you ever want to work with someone else, everything stays with you.'],
          ['Will the site work on mobile?', 'Yes. Design and development are responsive and tested across screen sizes, because most visitors arrive from phones.'],
          ['What about SEO?', 'Every site is built with sound technical SEO: heading structure, loading speed, meta tags, a sitemap and a Search Console connection. Ongoing promotion is separate work — and we can talk about that too.'],
          ['What happens after launch?', 'You can maintain the site yourself through the CMS, request one-off updates, or agree on ongoing support. Launch is the beginning of the relationship, not the end.'],
        ],
        link: { label: 'The technical checklist every site should pass', href: '/posts/technical-seo-checklist' },
      },
    ],
    finalHeading: 'What does your website need to do?',
    finalParagraph: "Send a link to the current site, or write a few words about what you'd like to build. From there we'll find a starting point.",
    finalCta: "Let's talk about your website",
    relatedHeading: 'You can also simplify the work behind the website',
    spot: 'launch',
  },
  {
    slug: 'custom-development',
    navLabel: 'Custom development',
    title: 'Custom SaaS and software development',
    metaDescription:
      'Custom SaaS and software development: an MVP, an internal tool, a client portal or a dashboard. We start with the smallest version that proves value.',
    h1: 'When the tool you need doesn’t exist, we build it',
    intro: [
      'Sometimes the answer isn’t on the shelf: your process is unusual, the idea is new, or the existing tools simply don’t fit what you need.',
      'I design and build small, precise software products — an MVP, an internal tool, a client portal, or a system that centralizes the work. We start with the smallest version that proves value, and move based on real usage.',
    ],
    primaryCta: 'Let’s talk about what to build',
    sections: [
      {
        heading: 'What can we build together?',
        bulletIcons: ['digital', 'organize', 'key', 'scheduling', 'tracking'],
        bullets: [
          'An MVP or SaaS product to test an idea',
          'An internal tool that centralizes the team’s work',
          'A client portal or customer area',
          'A booking, scheduling or management system tailored to the process',
          'A dashboard connecting data from different sources',
        ],
        paragraphs: [
          'The work can include definition, user experience, design, development, launch and post-launch support. Before we start, the proposal defines what is included and what you will receive.',
        ],
      },
      {
        heading: 'When is custom development the answer — and when not?',
        cards: [
          {
            icon: 'choose-tool',
            title: 'When a shelf tool almost fits',
            text: 'If an existing tool covers most of the need, the right move is to start there or connect it with automation. Custom development pays off when the gap sits at the heart of the process, not at the edges.',
          },
          {
            icon: 'repeatable',
            title: 'When the process itself is the value',
            text: 'If the way you work is the difference — your own methodology or a unique service — a tool built around it protects that, instead of a foreign tool dictating how you work.',
          },
          {
            icon: 'next-step',
            title: 'When you need to test an idea',
            text: 'Before a big investment, we build a small version you can put in front of real users. What you learn from it is worth more than any plan on paper.',
          },
        ],
        paragraphs: ['Not sure? That is exactly the conversation worth having at the start.'],
        link: { label: 'When simple automation is enough', href: '/services/automation' },
      },
      {
        heading: 'How do we move forward?',
        diagram: 'process',
        paragraphs: [
          'We understand the need or the idea, define the smallest version that proves value, and build it in short iterations with clear points for feedback and approval.',
          'Working with coding agents shortens development time significantly, but every decision — structure, design, what goes in and what stays out — is made with you and for you. After launch we decide together what to expand and what to drop, based on real usage.',
        ],
        link: { label: 'See the projects', href: '/projects' },
      },
    ],
    finalHeading: 'Have an idea or a process that needs its own tool?',
    finalParagraph: 'Write a few words about what the tool or product needs to do, and for whom. We’ll check together whether custom development is the right step at all — and if so, where to start.',
    finalCta: 'Let’s talk about what to build',
    relatedHeading: 'Sometimes the answer is simpler',
    spot: 'results',
  },
  {
    slug: 'automation',
    navLabel: 'Automation',
    title: 'Business process automation and custom tools',
    metaDescription:
      'Business process automation and custom tools. We map repetitive manual work, check what your tools allow, and build a solution for a defined process.',
    h1: 'Less manual work that repeats itself',
    intro: [
      'Copying data, scattered documents, and manually tracking every inquiry can turn simple tasks into endless work.',
      'I help identify where work gets stuck, and build a tool or automation that fits your process.',
    ],
    primaryCta: "Let's see what can be simplified",
    sections: [
      {
        heading: 'Where can automation help?',
        diagram: 'machine',
        bulletIcons: ['form-collect', 'documents', 'tracking', 'transfer', 'reminder'],
        bullets: [
          'Collecting and organizing information from forms',
          'Preparing documents and reports',
          'Tracking tasks, inquiries and statuses',
          'Moving information between existing tools',
          'Reminders and follow-up tracking',
        ],
        paragraphs: [
          'Before building, we check what the existing tools allow, where human review is needed, and whether the action should be automated at all.',
        ],
      },
      {
        heading: 'Start with one process',
        diagram: 'loop',
        paragraphs: [
          "We map the current steps, choose a starting point, and define how we'll know the solution helps. Sometimes that takes automation, sometimes a small tool, and sometimes a simple change in how work is done.",
        ],
        link: { label: 'A short tool for turning a problem into a context document', href: '/posts/field-guide-v2' },
      },
      {
        heading: 'What does a process look like before and after?',
        paragraphs: [
          'A process many businesses share: an enquiry arrives through a form, gets copied manually into a spreadsheet, a quote is written in a separate document, sent by email — and then someone tries to remember who needs a follow-up. Once the process is organized: the details are collected automatically in one place, the quote document opens half-ready, and anyone who has not received an answer appears on a follow-up list.',
          'Automation does not replace judgment: when a human decision is needed — approving a quote, answering an unusual customer, checking sensitive content — the process stops and waits for you. The logic is simple: machines for the parts that repeat, people for the decisions.',
        ],
        link: { label: 'Which task is worth automating first?', href: '/posts/what-to-automate-first' },
      },
      {
        heading: 'No need to replace your tools',
        bulletIcons: ['transfer', 'documents', 'tracking', 'reminder', 'form-collect'],
        bullets: [
          'Email and calendar already in use',
          'Existing spreadsheets and tables',
          'Forms and enquiry collection',
          'Invoices and client documents',
          'Connecting systems with automation platforms where suitable',
        ],
        paragraphs: [
          'In most cases no new system is needed at all: we connect what already exists — email, spreadsheets, a CRM or forms — and add a small layer that moves information and reminds on time. When the existing tools are not enough, we build a small focused tool instead of buying a large system.',
        ],
      },
      {
        heading: 'Common questions',
        faqs: [
          ['How do we know if automation is even worth it?', 'We check how long the task takes and how often it repeats. A ten-minute task once a month does not justify development; a task that repeats daily across several people does. The first conversation exists exactly to check this — and if automation is not worthwhile, I will say so.'],
          ['How much does it cost?', 'There is no fixed price list, because the scope varies: connecting two existing tools is different from a custom tool with its own logic. That is why we start by defining the process and a proposal that fixes scope and price up front — no surprises halfway through.'],
          ['What happens when one of the tools changes or breaks?', 'Like any system, automation needs light maintenance. The process is built so it is easy to understand and fix, with short documentation — and we can also arrange a periodic check or ongoing support if needed.'],
          ['Is AI part of the automation?', 'Not necessarily. Some processes are only moving information and reminders. When there is text to summarize, documents to identify or complex decisions — that is where AI can help, while keeping human review of the outputs.'],
        ],
      },
    ],
    finalHeading: 'Which task do you do again and again?',
    finalParagraph: 'Tell me what you do manually, which tools you use, and where the process gets tangled.',
    finalCta: "Let's see what can be simplified",
    relatedHeading: 'More ways to improve the work',
    spot: 'proposal',
  },
  {
    slug: 'ai-training',
    navLabel: 'AI training',
    title: 'Practical AI training and implementation for businesses and teams',
    metaDescription:
      'AI training and implementation for business owners and teams with Isaac Feldman. Choosing tools, practicing on real tasks, and building a workflow with human review. AI workshops for faculties and academic staff too.',
    h1: 'Learn to work with AI through your own work',
    intro: [
      "You don't need to know every new tool. You need to understand where AI can help, how to work with it, and how to check the result.",
      'I guide business owners, teams and academic staff through hands-on familiarity with AI tools, using tasks they already do day to day.',
    ],
    primaryCta: "Let's talk about practical training",
    sections: [
      {
        heading: 'What can we work on together?',
        diagram: 'dialogue',
        bulletIcons: ['choose-tool', 'prompt', 'writing', 'organize', 'repeatable'],
        bullets: [
          'Choosing the right tool for the task',
          'Writing instructions and giving useful context',
          'Writing, editing and checking content',
          'Organizing information and preparing documents',
          'Building a repeatable, verifiable workflow',
        ],
        link: { label: 'Not sure which tool to start with? Try the starter questionnaire', href: '/en/tools/ai-starter' },
      },
      {
        heading: 'We work on a real task',
        diagram: 'cycle',
        paragraphs: [
          'We choose a task from your work, practice it together, and build a way of working you can continue on your own.',
          'Along the way you also learn to spot mistakes, check outputs, and decide what information is appropriate to share with the tools.',
          'The guidance can be tailored to one person or a team. Content, format and scope are defined by need.',
        ],
        link: { label: 'What working with a coding agent and replaceable models looks like', href: '/posts/pi-coding-agent-ai-agent-harness-local-models' },
      },
      {
        id: 'academia',
        heading: 'AI workshops for academia: a system of work for faculties, administrators and researchers',
        diagram: 'loop',
        bulletIcons: ['documents', 'organize', 'writing', 'choose-tool', 'repeatable'],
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
    ],
    finalHeading: 'What would you like to use AI for?',
    finalParagraph: 'Tell me who the training is for, and one task you would like to do more efficiently.',
    finalCta: "Let's talk about practical training",
    relatedHeading: 'From learning to tools and processes',
    spot: 'talk',
  },
  {
    slug: 'help-calls',
    navLabel: 'Tech help calls',
    title: 'Tech help calls: AI, vibe coding, websites and automations',
    metaDescription:
      'Stuck with an AI tool, a vibe-coding project, a website or an automation? Book a one-hour screen-share call and fix it together. ₪150 per call, bundles too.',
    h1: 'Stuck? Let’s fix it together, in one call',
    intro: [
      'Book an hour, share your screen, and we work on the actual problem together: an AI tool that won’t do what you need, a vibe-coding project that broke, a site that won’t deploy, or an automation that won’t run.',
      'No long email threads, no guesswork. I work with these tools every day, and by the end of the call you have a fix or a clear path to one.',
    ],
    primaryCta: 'Book a call',
    primaryHref: '#book',
    secondaryCta: { label: 'See pricing', href: '#pricing' },
    stickyCta: { text: 'Stuck? A one-hour help call from ₪150', cta: 'Book a call', href: '#book' },
    sections: [
      {
        heading: 'Sound familiar?',
        bulletIcons: ['bug', 'deploy-fail', 'transfer', 'search-drop', 'card', 'stack'],
        bullets: [
          'The AI wrote code, something broke, and you’ve spent two hours asking it to fix itself',
          'The project works on your machine but won’t go live: deploys, domains or environment variables',
          'Two tools need to talk to each other, and the integration just won’t work',
          'Your site is slow, dropped out of Google or shows an error, and you don’t know where to start',
          'You’re paying for an AI tool and still haven’t made it part of your work',
          'There are too many tools, and you’re not sure which ones you actually need',
        ],
        paragraphs: ['If that’s where you are, one call is the shortest way forward.'],
      },
      {
        heading: 'What we can work on',
        areas: [
          {
            title: 'AI tools & agents',
            text: 'Setting up ChatGPT and Claude for your work, Claude Code and Cursor, agents, local models, prompts and context documents.',
            icon: 'prompt',
          },
          {
            title: 'Vibe coding, unstuck',
            text: 'Lovable, Bolt or Cursor projects that broke, Git and GitHub, environment variables, deploys to Vercel or Dokploy, and domains.',
            icon: 'code',
          },
          {
            title: 'Websites',
            text: 'WordPress, Webflow and Wix issues, speed, technical SEO, Search Console, DNS and Cloudflare.',
            icon: 'landing',
          },
          {
            title: 'Automations',
            text: 'Workflows in Make, Zapier and n8n, and connections between the tools your business already uses.',
            icon: 'repeatable',
          },
        ],
        link: { label: '10 things every vibe coder should know', href: '/posts/10-things-every-vibe-coder-should-know' },
        logos: true,
      },
      {
        heading: 'What a call can look like',
        cards: [
          { icon: 'digital', title: 'A Lovable app that won’t go live', text: 'The build is done, but the deploy fails. We read the logs together, fix the environment variables and connect the domain.' },
          { icon: 'prompt', title: 'Claude Code going in circles', text: 'The agent fixes one thing and breaks another. We set up an AGENTS.md and a working order that give it its context back.' },
          { icon: 'landing', title: 'The site dropped out of Google', text: 'We check Search Console for what happened: redirects, robots, canonicals or deleted pages, and fix it.' },
          { icon: 'transfer', title: 'A form that never reaches the CRM', text: 'The Make or Zapier automation broke silently. We find where the data stops and get it flowing again.' },
          { icon: 'choose-tool', title: 'A local model instead of a subscription', text: 'We install Ollama, pick a model that fits your machine and connect it to the tools you work with.' },
          { icon: 'repeatable', title: 'A stack for a new project', text: 'Before you start building, we choose the tools, hosting and workflow so you won’t have to start over a month from now.' },
        ],
      },
      {
        heading: 'How a call goes',
        diagram: 'screenshare',
        bulletIcons: ['scheduling', 'video', 'next-step'],
        bullets: [
          'You book a time and tell me in a few words what happened and what you’ve already tried',
          'On the call you share your screen, and we work on the problem together, in your own tools and files',
          'By the end you know what was fixed, why it happened, and what comes next',
        ],
      },
      {
        heading: 'What can go wrong when you keep going alone',
        diagram: 'rescue',
        areas: [
          { title: 'A leaked API key', text: 'A key left in the code or pushed to GitHub is open to anyone who finds it, and the bill comes later.' , icon: 'key' },
          { title: 'Overwritten work', text: 'Without Git, one AI fix attempt can wipe out hours of work with no way back.' , icon: 'undo' },
          { title: 'A Google drop after a change', text: 'Missing redirects or pages deleted in a redesign can erase traffic that took years to build.' , icon: 'chart-down' },
          { title: 'An automation that runs twice', text: 'A double trigger sends customers the same email twice or creates duplicate records.' , icon: 'duplicate' },
          { title: 'A ballooning AI bill', text: 'An agent stuck in a loop, or a model too expensive for a simple task, drives costs up without you noticing.' , icon: 'coins' },
          { title: 'A fix that hides the problem', text: 'The AI silences the error instead of solving it, and the problem returns once the site is live.' , icon: 'bandage' },
        ],
        paragraphs: ['Most of these don’t look like a problem until it’s too late. On a call we don’t just fix what broke; we also check that none of them is waiting around the corner.'],
        link: { label: 'How much does a token actually cost', href: '/posts/how-much-does-a-token-cost' },
      },
      {
        id: 'pricing',
        heading: 'Pick the option that fits',
        paragraphs: ['Every call is one hour with me, on video with screen sharing, working in your own tools and files.'],
        packages: [
          {
            name: 'One call',
            price: '₪150',
            fit: 'For one focused problem',
            points: ['One 60-minute call', 'Hands-on in your own tools', 'For a specific bug or question'],
            cta: 'Book a call',
          },
          {
            name: 'Three calls',
            price: '₪400',
            fit: 'For a project that moves in stages',
            points: ['Three 60-minute calls', 'Tackle a bigger project over several sessions', 'Save ₪50 vs. single calls'],
            cta: 'Book 3 calls',
          },
          {
            name: 'Five calls',
            price: '₪700',
            fit: 'For a full setup or close support',
            points: ['Five 60-minute calls', 'Build a workflow or tool from scratch', 'Save ₪50 vs. single calls'],
            cta: 'Book 5 calls',
          },
        ],
      },
      {
        id: 'book',
        heading: 'Pick a time',
        paragraphs: ['Choose a package and a time that works for you, and you’ll get an email confirmation with all the details.'],
        booking: {
          fallback: 'Tell me briefly where you’re stuck, and I’ll get back to you to schedule a time.',
          fallbackCta: 'Schedule a call',
        },
      },
      {
        heading: 'Common questions',
        faqs: [
          ['How does the call work?', 'A one-hour video call with screen sharing. You show me the problem, and we work on it together in real time, in your own tools and files.'],
          ['Do I need to give you passwords or account access?', 'Usually not. Most of the work happens through your screen share, with you in control. If access is really needed, we decide on it together and keep it limited.'],
          ['What if the problem takes longer than an hour?', 'Many problems get solved in a single call. When the project is bigger, a 3- or 5-call bundle lets us move forward in stages.'],
          ['Do I need technical knowledge?', 'No. Come with the problem and access to the relevant tools. I explain each step as we go, so you can keep going on your own.'],
          ['How is a help call different from a project?', 'A help call is for a specific problem or question, and you work on it together with me. If you need a website, an automation or team training built from scratch, a project is the better fit.'],
          ['Which language are calls in?', 'English or Hebrew.'],
          ['Can I cancel or reschedule?', 'Of course. If something comes up, you can cancel or reschedule free of charge up to 24 hours before the call — full refund or credit, your choice. After that the call counts, since the time is held for you either way.'],
          ['How long are bundle calls valid?', 'Two months from purchase. Tip: book the next call at the end of each one — that way it never slips.'],
        ],
      },
    ],
    finalHeading: 'Where are you stuck?',
    finalParagraph: 'Book a call above, or send me a short note about the problem and I’ll get back to you.',
    finalCta: 'Send me a note',
    relatedHeading: 'When you need more than one call',
    spot: 'signpost',
  },
];

import type { Locale } from '@/lib/locale';

export const SERVICES_GROUP_LABEL: Record<Locale, string> = {
  he: 'שירותים',
  en: 'Services',
};

/** Descriptive homepage section links, per locale. */
export const SERVICE_HOME_LINKS: Record<Locale, { label: string; slug: string }[]> = {
  he: [
    { label: 'לפרטים על עיצוב ובניית אתרים', slug: 'websites' },
    { label: 'לפרטים על אוטומציה לעסק', slug: 'automation' },
    { label: 'לפרטים על הדרכה והטמעת AI', slug: 'ai-training' },
  ],
  en: [
    { label: 'More on website design & development', slug: 'websites' },
    { label: 'More on business automation', slug: 'automation' },
    { label: 'More on AI training & implementation', slug: 'ai-training' },
  ],
};

export function getServices(locale: Locale): ServicePage[] {
  return locale === 'en' ? SERVICES_EN : SERVICES_HE;
}

export function getService(slug: string, locale: Locale = 'he'): ServicePage | undefined {
  return getServices(locale).find((s) => s.slug === slug);
}

export function servicePath(slug: string): string {
  return `/services/${slug}`;
}
