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
};

export type ServicePage = {
  slug: string;
  navLabel: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  primaryCta: string;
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
    title: 'עיצוב ובניית אתרים לעסקים',
    metaDescription:
      'עיצוב ובניית אתרים לעסקים עם יצחק פלדמן: אפיון, חוויית משתמש, עיצוב ופיתוח. מתחילים בהבנת העסק, מגדירים היקף עבודה ומתקדמים עד ההשקה.',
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
      },
      {
        heading: 'איך מתקדמים?',
        diagram: 'process',
        paragraphs: [
          'משוחחים על העסק ועל הצורך, מגדירים היקף עבודה ומתקדמים דרך עיצוב ופיתוח, עם נקודות ברורות למשוב ולאישור.',
        ],
        link: { label: 'לצפייה בפרויקטים', href: '/projects' },
      },
    ],
    finalHeading: 'מה האתר שלכם צריך לעשות?',
    finalParagraph: 'שלחו קישור לאתר הקיים, או כתבו בקצרה מה תרצו לבנות. משם נמצא נקודת התחלה.',
    finalCta: 'בואו נדבר על האתר שלכם',
    relatedHeading: 'אפשר גם לפשט את העבודה שמאחורי האתר',
    spot: 'launch',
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
      'הדרכה והטמעת AI לבעלי עסקים ולצוותים עם יצחק פלדמן. בחירת כלים, תרגול על משימות אמיתיות ובניית תהליך עבודה עם בדיקה אנושית.',
    h1: 'ללמוד לעבוד עם AI דרך העבודה שלכם',
    intro: [
      'לא צריך להכיר כל כלי חדש. צריך להבין איפה AI יכול לעזור, איך לעבוד איתו ואיך לבדוק את התוצאה.',
      'אני מלווה בעלי עסקים וצוותים בהיכרות מעשית עם כלי AI, דרך משימות שהם כבר עושים ביום־יום.',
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
    ],
    finalHeading: 'במה הייתם רוצים להשתמש ב־AI?',
    finalParagraph: 'ספרו למי ההדרכה מיועדת ומהי משימה אחת שתרצו לבצע בצורה יעילה יותר.',
    finalCta: 'בואו נדבר על הדרכה מעשית',
    relatedHeading: 'מהלמידה אל הכלים והתהליכים',
    spot: 'talk',
  },
];


export const SERVICES_EN: ServicePage[] = [
  {
    slug: 'websites',
    navLabel: 'Websites',
    title: 'Website design and development for businesses',
    metaDescription:
      'Website design and development for businesses with Isaac Feldman: definition, user experience, design and development. We start by understanding the business, define scope, and move through to launch.',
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
    ],
    finalHeading: 'What does your website need to do?',
    finalParagraph: "Send a link to the current site, or write a few words about what you'd like to build. From there we'll find a starting point.",
    finalCta: "Let's talk about your website",
    relatedHeading: 'You can also simplify the work behind the website',
    spot: 'launch',
  },
  {
    slug: 'automation',
    navLabel: 'Automation',
    title: 'Business process automation and custom tools',
    metaDescription:
      'Business process automation and custom tools with Isaac Feldman. We map repetitive manual work, check what existing tools allow, and build a solution for a defined process.',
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
      'AI training and implementation for business owners and teams with Isaac Feldman. Choosing tools, practicing on real tasks, and building a workflow with human review.',
    h1: 'Learn to work with AI through your own work',
    intro: [
      "You don't need to know every new tool. You need to understand where AI can help, how to work with it, and how to check the result.",
      'I guide business owners and teams through hands-on familiarity with AI tools, using tasks they already do day to day.',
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
    ],
    finalHeading: 'What would you like to use AI for?',
    finalParagraph: 'Tell me who the training is for, and one task you would like to do more efficiently.',
    finalCta: "Let's talk about practical training",
    relatedHeading: 'From learning to tools and processes',
    spot: 'talk',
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
