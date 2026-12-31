import type { Locale } from '@/lib/locale';
import type { PathId } from './education';

/**
 * Conversion copy for the education pages: first-session offer, sample artifacts,
 * request dialog, sticky rail and exit offer. Prices and terms come from
 * EDUCATION_CONFIG / PATH_PRICES in ./education.ts.
 */

export type PathSample = {
  heading?: string;
  scenario?: { title: string; text: string };
  table?: { caption: string; head: string[]; rows: string[][] };
  before?: string;
  after?: string;
  artifactHeading: string;
  artifact: string[];
};

export type EducationOfferCopy = {
  heroOffer: (price: string, first: string) => string;
  overviewOffer: (min: string, max: string, first: string) => string;
  creditShort: string;
  sampleHeading: string;
  sampleLabel: string;
  beforeLabel: string;
  afterLabel: string;
  samples: Record<PathId, PathSample>;
  firstSession: {
    heading: string;
    text: string;
    points: (first: string) => string[];
    realistic: string;
    byPath?: Partial<Record<PathId, { text: string; realistic: string }>>;
  };
  offerFaqs: [string, string][];
  request: {
    title: string;
    format: (first: string) => string;
    pathLabel: string;
    unsure: string;
    name: string;
    email: string;
    phone: string;
    task: string;
    taskPh: string;
    optional: string;
    submit: string;
    sending: string;
    notice: string;
    privacy: string;
    successTitle: string;
    successBody: string;
    close: string;
    emailInvalid: string;
    phoneInvalid: string;
    error: string;
    fallback: string;
    leadHelp: string;
  };
  sticky: { text: (topic: string, first: string) => string; cta: string; dismiss: string };
  exit: {
    heading: string;
    body: (first: string) => string;
    cta: string;
    secondary: string;
    dismiss: string;
  };
  overviewTopic: string;
  bandTitle: string;
  cardCta: string;
};

const HE: EducationOfferCopy = {
  heroOffer: (price, first) => `המסלול המלא: ${price} לעשרה מפגשים · מפגש ראשון: ${first}`,
  overviewOffer: (min, max, first) => `ארבעה מסלולים, ${min}–${max} לעשרה מפגשים · מפגש ראשון: ${first}`,
  creditShort: 'אם ממשיכים, המפגש נספר כמפגש הראשון והתשלום מתקזז ממחיר המסלול.',
  sampleHeading: 'איך נראה התוצר בפועל?',
  sampleLabel: 'דוגמה להמחשה, לא תוצאה של לקוח',
  beforeLabel: 'לפני',
  afterLabel: 'אחרי',
  samples: {
    research: {
      heading: 'תוצר שאפשר להשתמש בו גם מחר',
      scenario: {
        title: 'דוגמה להמחשה: בחירת ספק לפרויקט',
        text: 'במקום לסכם כמה הצעות ולקבל דירוג כללי מה-AI, נבנה השוואה שמבדילה בין מה שהספק כתב, מה שאפשר לאמת, ומה שחסר כדי לקבל החלטה. למשל, ספק אחד מציין תחזוקה בתכולת ההצעה, ואצל אחר לא ברור אם התמיכה כלולה. הפער מסומן כשאלה להמשך בירור, לא כהנחה.',
      },
      table: {
        caption: 'קטע מטבלת הממצאים',
        head: ['נושא', 'ספק א׳', 'ספק ב׳'],
        rows: [
          ['תחזוקה', 'כלולה, לפי ההצעה (טענת ספק)', 'לא צוין בהצעה'],
          ['מקור ותאריך', 'הצעת מחיר, עמ׳ 3', 'הצעת מחיר, ללא פירוט'],
          ['סטטוס', 'לאמת בחוזה', 'שאלה פתוחה לספק'],
        ],
      },
      artifactHeading: 'מה מקבלים בסוף',
      artifact: [
        'מסמך הקשר שמסביר את מטרת המחקר.',
        'טבלת ממצאים עם מקורות ותאריכים.',
        'שאלות פתוחות והבחנה בין עובדות למסקנות.',
        'דוח קצר שאפשר להציג, לעדכן ולהעביר לאדם נוסף או לכלי AI אחר.',
      ],
    },
    business: {
      before: 'הצעות מחיר נכתבות מאפס בכל פעם, והמידע מפוזר במיילים ובוואטסאפ.',
      after: 'תהליך כתוב עם תבנית, נקודת אישור אנושית ודרך ידנית כשמשהו לא עובד.',
      artifactHeading: 'מפת תהליך: הצעת מחיר',
      artifact: [
        'פנייה נכנסת נאספת לטופס אחד',
        'AI מכין טיוטה לפי מסמך ההקשר העסקי',
        'נקודת אישור: אתם בודקים מחיר ותנאים',
        'ההצעה נשלחת ללקוח ומתועדת',
        'גיבוי ידני: אם הטיוטה לא סבירה, ממשיכים מהתבנית',
      ],
    },
    marketing: {
      before: 'פוסטים כלליים שנכתבו בצ׳אט, בלי הקול של המותג ובלי מדידה.',
      after: 'רעיון מקורי אחד הופך לכמה תוצרים מתואמים, עם כללי בדיקה ומדד אחד.',
      artifactHeading: 'מקור אחד, כמה תוצרים',
      artifact: [
        'מקור: הקלטה קולית קצרה על טעות נפוצה של לקוחות',
        'פוסט שנערך לפי מסמך ההקשר של המותג',
        'שלוש שקופיות מאותו רעיון',
        'פסקה לניוזלטר עם קישור לדף נחיתה',
        'מדד: כמה פניות הגיעו מהדף בתוך שבועיים',
      ],
    },
    'web-development': {
      before: 'אתר שסוכן AI בנה, ואף אחד לא יודע לשנות אותו בלי לשבור.',
      after: 'פרויקט עם גרסאות, תוכן שנערך ב-CMS ובדיקה קבועה לפני כל פרסום.',
      artifactHeading: 'צ׳קליסט לפני פרסום',
      artifact: [
        'השינוי נשמר ב-Git עם תיאור ברור',
        'התוכן נערך ב-CMS, לא בקוד',
        'הדף נבדק בנייד ובמחשב',
        'קישורים, טפסים וכותרות SEO נבדקו',
        'יש נקודת שחזור אם משהו נשבר',
      ],
    },
  },
  firstSession: {
    heading: 'מה קורה במפגש הראשון?',
    text: 'הביאו משימה אחת. נבין את הבעיה, ננסה יחד דרך עבודה בעזרת AI ונבדוק מה כדאי לעשות בהמשך.',
    points: (first) => ['שעה אחת, אחד על אחד, בזום', `${first}, בלי התחייבות להמשך`, 'עובדים על משימה אמיתית שלכם'],
    realistic: 'בשעה אחת לא מסיימים אתר, קמפיין, אוטומציה או דוח שלמים. יוצאים עם כיוון ברור וצעד הבא.',
    byPath: {
      research: {
        text: 'הביאו שאלה אמיתית שאתם מנסים לענות עליה, דוח שצריך להבין או כמה מקורות שתרצו להשוות. נעבוד יחד במשך שעה, נגדיר את המחקר, ננסה דרך עבודה מתאימה ונבדוק ממצא ראשון ככל שהמקורות מאפשרים. בסוף תדעו מה הצעד הבא, גם אם לא תמשיכו למסלול המלא.',
        realistic: 'היקף התוצאה תלוי בנושא ובגישה למקורות. אין הבטחה להשלמת מחקר מורכב במפגש אחד.',
      },
    },
  },
  offerFaqs: [
    ['מה קורה במפגש הראשון?', 'מביאים משימה אחת, מבינים את הבעיה, מנסים יחד דרך עבודה בעזרת AI ומחליטים מה כדאי לעשות בהמשך. שעה אחת בזום, 150 ₪.'],
    ['מה אם לא אמשיך למסלול המלא?', 'אין התחייבות. משלמים רק על המפגש הראשון ונשארים עם מה שעבדנו עליו.'],
    ['האם 150 ₪ מתקזזים ממחיר המסלול?', 'כן. אם ממשיכים, המפגש הראשון נספר כמפגש 1 מתוך 10 והסכום מתקזז מהמחיר המלא.'],
    ['איך קובעים מועד?', 'שולחים בקשה, ויצחק חוזר אליכם לתיאום מועד בזום. שליחת הבקשה אינה הזמנה או תשלום.'],
  ],
  request: {
    title: 'בקשת מפגש ראשון',
    format: (first) => `שעה אחת, אחד על אחד, בזום · ${first} · בלי התחייבות להמשך`,
    pathLabel: 'מסלול',
    unsure: 'עדיין לא בטוחים',
    name: 'שם',
    email: 'אימייל',
    phone: 'טלפון',
    task: 'משימה שתרצו להביא',
    taskPh: 'למשל: לסכם 20 מסמכים לדוח אחד',
    optional: 'לא חובה',
    submit: 'שליחת בקשה',
    sending: 'שולחים…',
    notice: 'זו בקשה, לא הזמנה או תשלום. יצחק יחזור אליכם לתיאום מועד ותשלום.',
    privacy: 'מדיניות פרטיות',
    successTitle: 'הבקשה נשלחה',
    successBody: 'יצחק יחזור אליכם במייל לתיאום מועד. עדיין לא נקבע מועד ולא בוצע תשלום.',
    close: 'סגירה',
    emailInvalid: 'בדקו את כתובת האימייל.',
    phoneInvalid: 'בדקו את מספר הטלפון.',
    error: 'משהו השתבש. הפרטים נשמרו בטופס, אפשר לנסות שוב.',
    fallback: 'או פנו דרך עמוד יצירת הקשר',
    leadHelp: 'מפגש ראשון בהכשרת AI',
  },
  sticky: {
    text: (topic, first) => `${topic} · מפגש ראשון ב-${first}`,
    cta: 'לבקשת מפגש ראשון',
    dismiss: 'הסתרת הסרגל',
  },
  exit: {
    heading: 'רוצים לנסות AI על העבודה שלכם?',
    body: (first) => `הביאו משימה אמיתית אחת. נעבוד עליה יחד במשך שעה, אחד על אחד, ב-${first} ובלי התחייבות להמשך.`,
    cta: 'לבקשת מפגש ראשון ב-150 ₪',
    secondary: 'לצפייה בתוכנית המסלול',
    dismiss: 'לא עכשיו',
  },
  overviewTopic: 'הכשרת AI',
  bandTitle: 'מוכנים להתחיל? הביאו משימה אחת.',
  cardCta: 'מפגש ראשון ב-150 ₪',
};

const EN: EducationOfferCopy = {
  heroOffer: (price, first) => `Full path: ${price} for ten sessions · First session: ${first}`,
  overviewOffer: (min, max, first) => `Four paths, ${min}–${max} for ten sessions · First session: ${first}`,
  creditShort: 'If you continue, this counts as lesson one and the ₪150 is deducted from the full path.',
  sampleHeading: 'What the output looks like',
  sampleLabel: 'Illustrative example, not a client result',
  beforeLabel: 'Before',
  afterLabel: 'After',
  samples: {
    research: {
      heading: 'A result you can use tomorrow',
      scenario: {
        title: 'Illustrative scenario: selecting a supplier for a project',
        text: "Instead of summarizing several proposals and accepting AI's overall ranking, we build a comparison that distinguishes vendor claims, evidence and information still needed to decide. For example, one proposal lists maintenance as included while another does not say whether support is included. The gap becomes a question to resolve, not an assumption.",
      },
      table: {
        caption: 'Excerpt from the findings register',
        head: ['Topic', 'Vendor A', 'Vendor B'],
        rows: [
          ['Maintenance', 'Included, per the proposal (vendor claim)', 'Not mentioned in the proposal'],
          ['Source and date', 'Quote, page 3', 'Quote, no detail'],
          ['Status', 'Verify in the contract', 'Open question for the vendor'],
        ],
      },
      artifactHeading: 'What you end up with',
      artifact: [
        'Context document explaining the purpose of the research.',
        'Findings register with sources and dates.',
        'Open questions and a clear distinction between facts and conclusions.',
        'Concise report you can present, update or hand to another person or AI tool.',
      ],
    },
    business: {
      before: 'Quotes are written from scratch every time, and the details are scattered across email and WhatsApp.',
      after: 'A written process with a template, a human approval point and a manual fallback when something fails.',
      artifactHeading: 'Process map: sending a quote',
      artifact: [
        'Incoming request collected in one form',
        'AI drafts the quote from the business context file',
        'Approval point: you check price and terms',
        'Quote sent to the client and logged',
        'Manual fallback: if the draft is off, continue from the template',
      ],
    },
    marketing: {
      before: 'Generic chatbot posts with no brand voice and no measurement.',
      after: 'One original idea becomes several coordinated assets, with review rules and one metric.',
      artifactHeading: 'One source, several assets',
      artifact: [
        'Source: a short voice note about a common customer mistake',
        'A post edited against the brand context document',
        'Three slides from the same idea',
        'A newsletter paragraph linking to a landing page',
        'Metric: requests from the page within two weeks',
      ],
    },
    'web-development': {
      before: 'A site an AI agent built that nobody can change without breaking it.',
      after: 'A versioned project, content edited in a CMS and a fixed check before every release.',
      artifactHeading: 'Pre-release checklist',
      artifact: [
        'The change is committed to Git with a clear message',
        'Content is edited in the CMS, not in code',
        'The page is checked on mobile and desktop',
        'Links, forms and SEO titles are checked',
        'There is a restore point if something breaks',
      ],
    },
  },
  firstSession: {
    heading: 'What happens in the first session?',
    text: "Bring one task. We'll understand the problem, try a practical AI-assisted approach together and agree what makes sense next.",
    points: (first) => ['60 minutes, one-to-one over Zoom', `${first}, no obligation to continue`, 'We work on a real task of yours'],
    realistic: "One hour won't produce a finished website, campaign, automation or report. You leave with a clear direction and a next step.",
    byPath: {
      research: {
        text: "Bring a real question, a report you need to understand or sources you would like to compare. In one hour, we define the research, try a suitable approach and check a first finding where the sources permit. You'll know what to do next, even if you don't continue with the full path.",
        realistic: 'The result depends on the subject and on access to sources. Complex research cannot be promised in one session.',
      },
    },
  },
  offerFaqs: [
    ['What happens in the first session?', "You bring one task. We understand the problem, try a practical AI-assisted approach together and agree what makes sense next. 60 minutes over Zoom, ₪150."],
    ["What if I don't continue with the full path?", "There's no obligation. You pay only for the first session and keep what we worked on."],
    ['Is the ₪150 deducted from the path price?', 'Yes. If you continue, the first session counts as lesson 1 of 10 and the amount is deducted from the full price.'],
    ['How is the session scheduled?', 'You send a request and Isaac gets back to you to arrange a Zoom time. Sending the request is not a booking or a payment.'],
  ],
  request: {
    title: 'Request a first session',
    format: (first) => `60 minutes, one-to-one over Zoom · ${first} · No obligation to continue`,
    pathLabel: 'Path',
    unsure: 'Not sure yet',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    task: 'A task you would like to bring',
    taskPh: 'e.g. summarize 20 documents into one report',
    optional: 'optional',
    submit: 'Send request',
    sending: 'Sending…',
    notice: 'This is a request, not a booking or payment. Isaac will get back to you to arrange a time and payment.',
    privacy: 'Privacy policy',
    successTitle: 'Request sent',
    successBody: 'Isaac will email you to arrange a time. No session has been booked and no payment has been taken yet.',
    close: 'Close',
    emailInvalid: 'Please check the email address.',
    phoneInvalid: 'Please check the phone number.',
    error: 'Something went wrong. Your details are still in the form, so you can try again.',
    fallback: 'Or use the contact page',
    leadHelp: 'AI training first session',
  },
  sticky: {
    text: (topic, first) => `${topic} · First session ${first}`,
    cta: 'Request a first session',
    dismiss: 'Hide this bar',
  },
  exit: {
    heading: 'Want to try AI on your own work?',
    body: (first) => `Bring one real task. We'll work on it together for an hour, one-to-one. ${first} with no obligation to continue.`,
    cta: 'Request my first session — ₪150',
    secondary: 'View the learning plan',
    dismiss: 'Not now',
  },
  overviewTopic: 'AI training',
  bandTitle: 'Ready to start? Bring one task.',
  cardCta: 'First session — ₪150',
};

export const getEducationOfferCopy = (locale: Locale) => (locale === 'he' ? HE : EN);
