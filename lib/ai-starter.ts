export const AI_STARTER_ENGINE_VERSION = '2026-12-27.2';
export const AI_STARTER_CATALOG_VERSION = 'catalog-2026-12-27';
export const AI_STARTER_SCHEMA_VERSION = 2;
export const AI_STARTER_REVIEW_DAYS = 90;

export type Goal = 'save_time' | 'grow_business' | 'career' | 'create' | 'understand' | 'solve_problem';
export type Role = 'employee' | 'business_owner' | 'freelancer' | 'educator_student' | 'creative' | 'job_seeker' | 'technical' | 'other';
export type Task = 'writing' | 'research' | 'marketing' | 'design' | 'organization' | 'automation';
export type Experience = 'none' | 'tried' | 'regular' | 'experienced';
export type Budget = 'free' | 'small' | 'flexible' | 'unknown';
export type LearningFormat = 'read' | 'watch' | 'listen' | 'practice' | 'guidance';
export type AiStarterLocale = 'he' | 'en';
export type Localized = Record<AiStarterLocale, string>;

export interface WizardAnswers {
  schemaVersion: number;
  goals: Goal[];
  primaryGoal: Goal | null;
  role: Role | null;
  tasks: Task[];
  primaryTask: Task | null;
  experience: Experience | null;
  budget: Budget | null;
  learningFormats: LearningFormat[];
  existingEcosystems: string[];
  existingAiToolIds: string[];
}

export interface UseCase {
  id: string;
  tasks: Task[];
  goals: Goal[];
  roles?: Role[];
  experiences?: Experience[];
  headline: Localized;
  reason: Localized;
  exercise: Localized;
  samplePrompt: Localized;
  expectedOutput: Localized;
  reviewStep: Localized;
  followUpExercise?: Localized;
  riskNote?: Localized;
}

export interface ToolCatalogEntry {
  id: string;
  name: string;
  officialUrl: string;
  category: string;
  status: 'draft' | 'published' | 'archived';
  pricingType: 'free' | 'freemium' | 'paid' | 'unknown';
  usableForFree: boolean;
  paymentDetailsRequired?: boolean;
  lastVerifiedAt: string | null;
  difficulty: Experience[];
  goals: Goal[];
  tasks: Task[];
  roles: Role[];
  ecosystemTags: string[];
  useCases: UseCase[];
  editorialPriority: number;
  safetyNotes?: Localized;
}

export interface ContentResource {
  id: string;
  title: string;
  canonicalUrl: string;
  status: 'draft' | 'published' | 'archived';
  format: 'post' | 'podcast' | 'video' | 'guide' | 'exercise';
  locale: AiStarterLocale;
  goals: Goal[];
  tasks: Task[];
  roles: Role[];
  experienceLevels: Experience[];
  toolIds: string[];
  updatedAt: string;
  parentPostId?: string;
  alternateLanguage?: boolean;
}

export interface Recommendation {
  toolId: string;
  useCaseId: string;
  role: 'primary' | 'complementary' | 'alternative';
  name: string;
  officialUrl: string;
  category: string;
  pricingType: ToolCatalogEntry['pricingType'];
  usableForFree: boolean;
  lastVerifiedAt: string | null;
  headline: Localized;
  reason: Localized;
  exercise: Localized;
  samplePrompt: Localized;
  expectedOutput: Localized;
  reviewStep: Localized;
  followUpExercise?: Localized;
  roleInPlan?: Localized;
  riskNote?: Localized;
  matchedSignals: string[];
  score: number;
}

export interface RoadmapStage {
  stage: number;
  title: Localized;
  exercise: Localized;
  toolId?: string;
}

export interface Roadmap {
  engineVersion: string;
  catalogVersion: string;
  profileSummary: Localized;
  recommendations: Recommendation[];
  plan: RoadmapStage[];
  contentIds: string[];
  assumedStarter: boolean;
}

const GOALS = ['save_time', 'grow_business', 'career', 'create', 'understand', 'solve_problem'] as const;
const ROLES = ['employee', 'business_owner', 'freelancer', 'educator_student', 'creative', 'job_seeker', 'technical', 'other'] as const;
const TASKS = ['writing', 'research', 'marketing', 'design', 'organization', 'automation'] as const;
const EXPERIENCES = ['none', 'tried', 'regular', 'experienced'] as const;
const BUDGETS = ['free', 'small', 'flexible', 'unknown'] as const;
const FORMATS = ['read', 'watch', 'listen', 'practice', 'guidance'] as const;
const ECOSYSTEMS = ['office_email', 'google_workspace', 'microsoft_365', 'canva_design', 'website_cms', 'coding_tools', 'spreadsheets', 'other', 'unknown'] as const;

const SCORE = {
  task: 5,
  primaryTask: 9,
  goal: 3,
  primaryGoal: 4,
  role: 2,
  experience: 3,
  ecosystem: 2,
  ecosystemMax: 4,
  existingToolNewUse: 1,
  existingToolKnown: -5,
  beginnerUseCase: 2,
  complementaryFloor: 8,
  complementaryShare: 0.45,
  alternativeShare: 0.6,
} as const;

const C = (he: string, en: string): Localized => ({ he, en });

export const AI_STARTER_TOOLS: ToolCatalogEntry[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    officialUrl: 'https://chatgpt.com/',
    category: 'general assistant',
    status: 'published',
    pricingType: 'freemium',
    usableForFree: true,
    lastVerifiedAt: '2026-12-27',
    difficulty: ['none', 'tried', 'regular', 'experienced'],
    goals: ['save_time', 'career', 'create', 'understand', 'solve_problem', 'grow_business'],
    tasks: ['writing', 'research', 'organization', 'marketing', 'automation'],
    roles: ROLES.slice(),
    ecosystemTags: ['office_email', 'other', 'unknown'],
    editorialPriority: 2,
    safetyNotes: C('לא להדביק מידע אישי, סודי או מזהה לקוחות. לבדוק עובדות ונסיבות לפני שימוש.', 'Do not paste private, confidential or customer-identifying data. Verify facts and context before using output.'),
    useCases: [
      {
        id: 'chatgpt-writing',
        tasks: ['writing', 'marketing'],
        goals: ['save_time', 'grow_business', 'career', 'create'],
        roles: ['employee', 'business_owner', 'freelancer', 'job_seeker'],
        headline: C('לנסח מיילים ותוכן מהר יותר', 'Draft emails and content faster'),
        reason: C('נקודת התחלה גמישה לניסוח מיילים, פוסטים, הצעות ותשובות — בלי ללמוד מערכת מסובכת.', 'A flexible starting point for drafting emails, posts, proposals and replies without learning a complex system.'),
        exercise: C('בחרו מייל או הודעה אמיתית ולא רגישה ובקשו שלוש גרסאות: קצרה, חמה ומקצועית. השוו לנוסח הרגיל שלכם.', 'Choose one real, non-sensitive email or message and ask for three versions: short, warm and professional. Compare them with your usual draft.'),
        samplePrompt: C('הנה מייל אמיתי שאני צריך לכתוב: [תיאור קצר של המייל בלי פרטים אישיים]. הצע שלוש גרסאות: קצרה, חמה ומקצועית. ציין איזו מניעה עומדת מאחורי כל גרסה.', 'Here is a real email I need to write: [short description, no personal details]. Suggest three versions: short, warm and professional. Note the intent behind each.'),
        expectedOutput: C('שלוש גרסאות טיוטה להשוואה, עם הסבר קצר לכל גרסה.', 'Three draft versions to compare, with a short explanation for each.'),
        reviewStep: C('קראו את הגרסה שבחרתם בקול והחליפו משפט אחד במשהו שאתם באמת הייתם אומרים.', 'Read your chosen version aloud and replace one sentence with something you would actually say.'),
        followUpExercise: C('שמרו את הפרומפט שעבד הכי טוב כתבנית קבועה לשימוש חוזר.', 'Save the prompt that worked best as a reusable template.'),
      },
      {
        id: 'chatgpt-planning',
        tasks: ['organization', 'research'],
        goals: ['save_time', 'understand', 'solve_problem'],
        headline: C('להפוך בלגן לתוכנית שבועית', 'Turn a mess into a weekly plan'),
        reason: C('עוזר להפוך רשימה מבולגנית לתוכנית, שאלות והשערות שצריך לבדוק.', 'Helps turn a messy list into a plan, questions and assumptions that need checking.'),
        exercise: C('הדביקו רשימת משימות גנרית ובקשו תוכנית שבועית עם שלוש עדיפויות וסיכון אחד לבדיקה.', 'Paste a generic task list and ask for a weekly plan with three priorities and one risk to check.'),
        samplePrompt: C('הנה רשימת המשימות שלי לשבוע: [רשימה כללית בלי פרטים רגישים]. סדר אותה לתוכנית שבועית עם שלוש עדיפויות בלבד, וציין סיכון אחד שכדאי לבדוק.', 'Here is my task list for the week: [generic list, no sensitive details]. Turn it into a weekly plan with only three priorities, and flag one risk worth checking.'),
        expectedOutput: C('תוכנית שבועית עם שלוש עדיפויות ברורות וסיכון אחד מסומן.', 'A weekly plan with three clear priorities and one flagged risk.'),
        reviewStep: C('בדקו שהעדיפויות באמת מה שיעשה הבדל השבוע, וגרעו פריט אחד לפחות.', 'Check that the priorities are what will actually make a difference this week, and cut at least one item.'),
      },
      {
        id: 'chatgpt-learn',
        tasks: ['research', 'automation'],
        goals: ['understand', 'solve_problem', 'career'],
        roles: ['educator_student', 'technical', 'job_seeker', 'other'],
        headline: C('להבין מונחי AI בגובה העיניים', 'Understand AI concepts at eye level'),
        reason: C('מתאים לשאול “למה” ו“איך” בקצב שלכם, ולקבל הסבר בגובה העיניים.', 'Works well for asking “why” and “how” at your own pace, with explanations matched to your level.'),
        exercise: C('בקשו הסבר למונח AI אחד בעזרת דוגמה מהעבודה שלכם, ואז חידון קצר לבדיקת הבנה.', 'Ask for one AI concept explained through an example from your work, then a short quiz to check understanding.'),
        samplePrompt: C('הסבר לי את המונח [מונח AI] בעזרת דוגמה מתחום העבודה שלי: [תחום]. אחר כך שאל אותי שלוש שאלות קצרות כדי לבדוק שהבנתי.', 'Explain the term [AI concept] using an example from my field: [field]. Then ask me three short questions to check my understanding.'),
        expectedOutput: C('הסבר קצר עם דוגמה רלוונטית וחידון קטן לבדיקה עצמית.', 'A short explanation with a relevant example and a small self-check quiz.'),
        reviewStep: C('אם פספסתם שאלה בחידון, בקשו הסבר נוסף בדרך אחרת לפני שממשיכים.', 'If you miss a quiz question, ask for the explanation again a different way before moving on.'),
      },
    ],
  },
  {
    id: 'gemini-notebook',
    name: 'Gemini Notebook',
    officialUrl: 'https://notebook.google/',
    category: 'research workspace',
    status: 'published',
    pricingType: 'freemium',
    usableForFree: true,
    lastVerifiedAt: '2026-12-27',
    difficulty: ['tried', 'regular', 'experienced'],
    goals: ['understand', 'save_time', 'career', 'solve_problem'],
    tasks: ['research', 'organization'],
    roles: ['educator_student', 'employee', 'technical', 'job_seeker', 'other'],
    ecosystemTags: ['google_workspace', 'office_email'],
    editorialPriority: 2,
    safetyNotes: C('להעלות רק מסמכים שמותר לשתות. המקורות עוזרים לבדוק, אבל לא מחליפים ביקורת.', 'Upload only documents you are allowed to share. Sources help checking, but do not replace judgment.'),
    useCases: [
      {
        id: 'notebook-sources',
        tasks: ['research'],
        goals: ['understand', 'solve_problem', 'career'],
        roles: ['educator_student', 'employee', 'job_seeker'],
        headline: C('ללמוד מן המסמכים שלכם', 'Learn from your own documents'),
        reason: C('חזק במיוחד כשצריך ללמוד ממסמכים שאתם בוחרים, במקום תשובה כללית מהאינטרנט.', 'Especially strong when you need to learn from documents you choose rather than a generic web answer.'),
        exercise: C('פתחו מחברת עם מסמך לא רגיש אחד ובקשו מדריך לימוד, חמש שאלות ורשימת מונחים.', 'Start a notebook with one non-sensitive document and ask for a study guide, five questions and a glossary.'),
        samplePrompt: C('מתוך המסמך שהעליתי, הפק מדריך לימוד קצר, חמש שאלות לבדיקה עצמית ורשימת מונחים. ציין באילו חלקים במסמך התבססת.', 'From the document I uploaded, produce a short study guide, five self-check questions and a glossary. Point to which parts of the document you used.'),
        expectedOutput: C('מדריך לימוד, חמש שאלות ורשימת מונחים עם הפניות למקור.', 'A study guide, five questions and a glossary with source references.'),
        reviewStep: C('פתחו פסקה אחת מהמקור ובדקו שהסיכום שלה מדויק לפני שמסתמכים על השאר.', 'Open one section of the source and verify its summary is accurate before trusting the rest.'),
      },
      {
        id: 'notebook-organize',
        tasks: ['organization', 'research'],
        goals: ['save_time', 'understand'],
        headline: C('לסדר חומר קיים למפת עבודה', 'Organize existing material into a work map'),
        reason: C('מארגן חומר קיים לתוך סיכום, קווים מנחים ונקודות להמשך.', 'Organizes existing material into a summary, guide and next-step notes.'),
        exercise: C('בקשו טבלת “מה ידוע / מה חסר / מה לבדוק” מתוך מקור אחד שאתם כבר משתמשים בו.', 'Ask for a “known / missing / check” table from one source you already use.'),
        samplePrompt: C('מתוך החומר במחברת, בנה טבלה עם שלוש עמודות: מה ידוע, מה חסר, מה לבדוק. אל תנחש דברים שלא מופיעים בחומר.', 'From the material in this notebook, build a three-column table: known, missing, to check. Do not guess anything that is not in the material.'),
        expectedOutput: C('טבלת ידוע/חסר/לבדוק שמבוססת רק על המקור שהעליתם.', 'A known/missing/check table based only on the source you uploaded.'),
        reviewStep: C('בדקו שהעמודה “חסר” באמת חסרה במסמך ולא רק נשמעת הגיונית.', 'Verify the “missing” column really is missing from the document and not just plausible-sounding.'),
      },
    ],
  },
  {
    id: 'canva',
    name: 'Canva',
    officialUrl: 'https://www.canva.com/',
    category: 'design and media',
    status: 'published',
    pricingType: 'freemium',
    usableForFree: true,
    lastVerifiedAt: '2026-12-27',
    difficulty: ['none', 'tried', 'regular'],
    goals: ['create', 'grow_business', 'career'],
    tasks: ['design', 'marketing', 'writing'],
    roles: ['creative', 'business_owner', 'freelancer', 'educator_student', 'employee'],
    ecosystemTags: ['canva_design', 'office_email'],
    editorialPriority: 1,
    safetyNotes: C('לבדוק רישיונות ומותג לפני פרסום; לא כל רכיב או שימוש ב-AI זמין באותה מידה במסלול החינמי.', 'Check licenses and brand fit before publishing; AI allowances and assets vary by plan.'),
    useCases: [
      {
        id: 'canva-visuals',
        tasks: ['design', 'marketing'],
        goals: ['create', 'grow_business'],
        headline: C('להפוך רעיון לגרפיקה שמוכנה לפרסום', 'Turn an idea into a publishable graphic'),
        reason: C('דרך נגישה להפוך רעיון או טקסט לגרפיקה, מצגת או חומר שיווקי בלי רקע בעיצוב.', 'An accessible way to turn an idea or text into a graphic, presentation or marketing asset without a design background.'),
        exercise: C('קחו פוסט או מוצר קיים ובקשו מ-Canva שלוש אפשרויות עיצוב לגרפיקה אחת. בחרו אחת וערכו ידנית.', 'Take an existing post or product and ask Canva for three design options for one graphic. Pick one and edit it manually.'),
        samplePrompt: C('אני צריך גרפיקה ל[ערוץ, למשל פוסט ברשת] בנושא [נושא]. הצע שלושה כיווני עיצוב שונים, ולכל אחד ציין לאיזה קהל הוא מתאים.', 'I need a graphic for [channel, e.g. social post] about [topic]. Suggest three different design directions, and note which audience each suits.'),
        expectedOutput: C('שלושה כיווני עיצוב לבחירה, שאחד מהם הופך לגרפיקה אחרי עריכה ידנית.', 'Three design directions to choose from, one of which becomes the final graphic after manual editing.'),
        reviewStep: C('לפני פרסום בדקו שהצבעים, הלוגו והפונט תואמים למותג שלכם ושאין אלמנטים בתשלום בתבנית.', 'Before publishing, check the colors, logo and font match your brand and the template uses no paid-only elements.'),
      },
      {
        id: 'canva-presentation',
        tasks: ['design', 'organization'],
        goals: ['career', 'create'],
        roles: ['educator_student', 'employee', 'job_seeker'],
        headline: C('ממסמך למצגת מסודרת', 'From document to tidy presentation'),
        reason: C('מקצר את הדרך ממסמך או רעיון למצגת מסודרת שאפשר לשפר.', 'Shortens the path from a document or idea to a tidy presentation you can improve.'),
        exercise: C('הזינו מתווה של שלוש נקודות ובקשו מצגת קצרה. החליפו דוגמה אחת בדוגמה אמיתית משלכם.', 'Enter a three-point outline and ask for a short deck. Replace one example with a real example of yours.'),
        samplePrompt: C('הנה מתווה למצגת: [שלוש נקודות]. הפוך אותו למצגת קצרה של חמש שקופיות, עם משפט מסר אחד בכל שקופית.', 'Here is a presentation outline: [three points]. Turn it into a short five-slide deck with one message per slide.'),
        expectedOutput: C('מצגת בסיסית של חמש שקופיות שמשמשת בסיס לעריכה אישית.', 'A basic five-slide deck that serves as a base for personal editing.'),
        reviewStep: C('החליפו לפחות דוגמה אחת בדוגמה אמיתית משלכם ובדקו שהמסר הראשי ברור מהשקופית הראשונה.', 'Replace at least one example with a real one of yours, and check the main message is clear from the first slide.'),
      },
    ],
  },
  {
    id: 'claude',
    name: 'Claude',
    officialUrl: 'https://claude.ai/',
    category: 'writing and analysis',
    status: 'published',
    pricingType: 'freemium',
    usableForFree: true,
    lastVerifiedAt: '2026-12-27',
    difficulty: ['tried', 'regular', 'experienced'],
    goals: ['save_time', 'career', 'create', 'understand', 'solve_problem'],
    tasks: ['writing', 'research', 'automation', 'organization'],
    roles: ['technical', 'employee', 'freelancer', 'educator_student', 'business_owner'],
    ecosystemTags: ['coding_tools', 'office_email', 'spreadsheets'],
    editorialPriority: 2,
    safetyNotes: C('אימייל נדרש לחשבון החינמי. להימנע ממסמכים חסויים ולדרוש רשימת הנחות כשמבקשים ניתוח.', 'The free account requires an email. Avoid confidential documents and ask for stated assumptions when requesting analysis.'),
    useCases: [
      {
        id: 'claude-documents',
        tasks: ['writing', 'research', 'organization'],
        goals: ['save_time', 'career', 'understand'],
        headline: C('לסכם ולנסח מסמכים בזהירות', 'Summarize and rewrite documents carefully'),
        reason: C('מתאים לעבודה זהירה על מסמכים, ניסוח מחדש וסיכום של חומר ארוך.', 'Fits careful work on documents, rewriting and summarizing longer material.'),
        exercise: C('תנו טקסט לא רגיש ובקשו סיכום בחמש נקודות, נוסח קצר ושאלות שהטקסט לא עונה עליהן.', 'Give a non-sensitive text and ask for a five-point summary, a shorter version and questions it does not answer.'),
        samplePrompt: C('הנה טקסט לא רגיש: [הדביקו טקסט]. סכם אותו בחמש נקודות, הצע נוסח קצר יותר, ורשום שלוש שאלות שהטקסט לא עונה עליהן.', 'Here is a non-sensitive text: [paste text]. Summarize it in five points, suggest a shorter version, and list three questions the text does not answer.'),
        expectedOutput: C('סיכום מסודר, נוסח מקוצר ורשימת שאלות פתוחות על הטקסט.', 'A tidy summary, a shorter version and a list of open questions about the text.'),
        reviewStep: C('השוו את הסיכום למקור: בדקו נקודה אחת אקראית וודאו שלא הומצא מידע.', 'Compare the summary to the source: check one random point and confirm nothing was invented.'),
      },
      {
        id: 'claude-technical',
        tasks: ['automation', 'research'],
        goals: ['solve_problem', 'save_time', 'understand'],
        roles: ['technical'],
        experiences: ['regular', 'experienced'],
        headline: C('למפות תהליך טכני לפני אוטומציה', 'Map a technical workflow before automating'),
        reason: C('מועיל כשצריך להבין קוד, לבדוק תהליך או לנסח אוטומציה לפני שמיישמים.', 'Useful when you need to understand code, review a workflow or draft automation before implementing.'),
        exercise: C('בקשו פירוק של תהליך חוזר לשלבים, נקודות כשל ובדיקה קטנה שאפשר להרצה.', 'Ask for a repeated workflow broken into steps, failure points and one small test you can run.'),
        samplePrompt: C('הנה תהליך שאני מבצע שוב ושוב: [תיאור כללי של התהליך]. פרק אותו לשלבים, סמן נקודות כשל אפשריות, והצע בדיקה קטנה אחת שאפשר להריץ לפני אוטומציה.', 'Here is a process I repeat: [generic description]. Break it into steps, flag possible failure points, and suggest one small test to run before automating.'),
        expectedOutput: C('מפת שלבים, רשימת נקודות כשל ובדיקה אחת קטנה להרצה.', 'A step map, a failure-point list and one small test to run.'),
        reviewStep: C('הריצו את הבדיקה הקטנה על מקרה אמיתי אחד לפני שבונים אוטומציה.', 'Run the small test on one real case before building any automation.'),
      },
    ],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    officialUrl: 'https://gemini.google.com/',
    category: 'general assistant',
    status: 'published',
    pricingType: 'freemium',
    usableForFree: true,
    lastVerifiedAt: '2026-12-27',
    difficulty: ['none', 'tried', 'regular', 'experienced'],
    goals: ['save_time', 'understand', 'create', 'solve_problem'],
    tasks: ['writing', 'research', 'organization', 'design'],
    roles: ROLES.slice(),
    ecosystemTags: ['google_workspace', 'office_email'],
    editorialPriority: 1,
    safetyNotes: C('חשבון Google נדרש לחלק מהשימושים. לבדוק הגדרות פרטיות ומדיניות ארגונית.', 'A Google account is required for some uses. Check privacy settings and workplace policy.'),
    useCases: [
      {
        id: 'gemini-google-work',
        tasks: ['writing', 'organization', 'research'],
        goals: ['save_time', 'understand'],
        roles: ['employee', 'educator_student', 'business_owner'],
        headline: C('לעבוד בתוך Google בלי להחליף כלים', 'Work inside Google without switching tools'),
        reason: C('בחירה הגיונית כשמרבית העבודה כבר קורית ב-Google Workspace.', 'A sensible choice when most work already happens in Google Workspace.'),
        exercise: C('בקשו טיוטת תשובה למייל גנרי, ואחר כך רשימת מה שצריך לשנות כדי שזה יישמע כמוכם.', 'Ask for a draft reply to a generic email, then a list of what to change so it sounds like you.'),
        samplePrompt: C('כתוב טיוטת תשובה למייל הכללי הזה: [תיאור המייל בלי פרטים]. אחר כך רשום מה צריך לשנות כדי שהטיוטה תישמע כמוני.', 'Draft a reply to this generic email: [describe the email, no details]. Then list what to change so the draft sounds like me.'),
        expectedOutput: C('טיוטת תשובה ורשימת שינויים שהופכת אותה לקול שלכם.', 'A draft reply plus a change list that turns it into your voice.'),
        reviewStep: C('בדקו שני משפטים שהייתם מנסחים אחרת, ותקנו אותם לפני שליחה.', 'Check two sentences you would phrase differently, and fix them before sending.'),
      },
      {
        id: 'gemini-brainstorm',
        tasks: ['design', 'marketing', 'writing'],
        goals: ['create', 'grow_business'],
        headline: C('סיעור רעיונות מהיר לתוכן', 'Fast idea brainstorm for content'),
        reason: C('מהיר לסיעור רעיונות, ניסוח ורעיונות ויזואליים בסיסיים.', 'Fast for brainstorming, phrasing and basic visual ideas.'),
        exercise: C('בקשו עשרה רעיונות לתוכן, ואז סינון לשלושה רעיונות לפי קהל ומטרה.', 'Ask for ten content ideas, then narrow to three by audience and goal.'),
        samplePrompt: C('הקהל שלי הוא [קהל] והמטרה היא [מטרה]. הצע עשרה רעיונות לתוכן, ואז סנן לשלושה הטובים ביותר עם נימוק אחד לכל רעיון.', 'My audience is [audience] and my goal is [goal]. Suggest ten content ideas, then narrow to the three best with one reason each.'),
        expectedOutput: C('רשימה של שלושה רעיונות מסוננים עם נימוק לכל אחד.', 'A shortlist of three filtered ideas with a reason for each.'),
        reviewStep: C('בדקו שלפחות רעיון אחד מתחבר לדבר אמיתי שאתם יכולים להפיק השבוע.', 'Check that at least one idea connects to something real you can produce this week.'),
      },
    ],
  },
  {
    id: 'microsoft-copilot',
    name: 'Microsoft Copilot',
    officialUrl: 'https://copilot.com/',
    category: 'work assistant',
    status: 'published',
    pricingType: 'freemium',
    usableForFree: true,
    lastVerifiedAt: '2026-12-27',
    difficulty: ['none', 'tried', 'regular'],
    goals: ['save_time', 'career', 'understand'],
    tasks: ['writing', 'organization', 'research', 'automation'],
    roles: ['employee', 'business_owner', 'educator_student', 'technical'],
    ecosystemTags: ['microsoft_365', 'office_email', 'spreadsheets'],
    editorialPriority: 1,
    safetyNotes: C('יכולות משתנות לפי סוג החשבון והרישיון. לבדוק מה זמין לפני שמסתמכים על תהליך.', 'Capabilities vary by account and license. Confirm what is available before relying on a workflow.'),
    useCases: [
      {
        id: 'copilot-office',
        tasks: ['writing', 'organization', 'research'],
        goals: ['save_time', 'career'],
        roles: ['employee', 'business_owner', 'educator_student'],
        headline: C('ממידע מפוזר למשימות מסודרות', 'From scattered notes to clear tasks'),
        reason: C('נקודת התחלה טבעית למי שחי ב-Outlook, Word, Excel או Teams.', 'A natural starting point for people living in Outlook, Word, Excel or Teams.'),
        exercise: C('בקשו סיכום של הערות פגישה גנריות לרשימת משימות, בעלים ותאריכי יעד.', 'Ask for generic meeting notes summarized into tasks, owners and due dates.'),
        samplePrompt: C('הנה הערות פגישה כלליות: [הדביקו הערות ללא שמות]. הפוך אותן לרשימת משימות עם בעלים ותאריך יעד לכל משימה.', 'Here are generic meeting notes: [paste notes without names]. Turn them into a task list with an owner and due date per task.'),
        expectedOutput: C('רשימת משימות מסודרת עם בעלים ותאריכי יעד.', 'A tidy task list with owners and due dates.'),
        reviewStep: C('וודאו שכל משימה באמת סוכמה בפגישה ושאין בעלים שהומצאו.', 'Make sure every task was actually agreed in the meeting and no owners were invented.'),
      },
      {
        id: 'copilot-spreadsheets',
        tasks: ['automation', 'organization'],
        goals: ['save_time', 'solve_problem'],
        headline: C('לתרגם צורך עסקי לטבלה עובדת', 'Turn a business need into a working table'),
        reason: C('יכול לעזור לתרגם צורך עסקי לנוסחה, טבלה או רעיון לאוטומציה קטנה.', 'Can help translate a business need into a formula, table or small automation idea.'),
        exercise: C('תארו בעיית טבלה אחת ובקשו שתי דרכים לפתור אותה, עם יתרון וסיכון לכל דרך.', 'Describe one spreadsheet problem and ask for two ways to solve it, with a benefit and risk for each.'),
        samplePrompt: C('יש לי בעיית טבלה: [תיאור הבעיה בלי נתונים אמיתיים]. הצע שתי דרכים לפתור אותה, עם יתרון וסיכון לכל דרך.', 'I have a spreadsheet problem: [describe it without real data]. Suggest two ways to solve it, with a benefit and a risk for each.'),
        expectedOutput: C('שתי דרכי פתרון להשוואה, עם יתרון וסיכון לכל אחת.', 'Two solution approaches to compare, with a benefit and risk for each.'),
        reviewStep: C('בדקו את הנוסחה המוצעת על שורת דמה לפני שמחילים על הנתונים האמיתיים.', 'Test the suggested formula on a dummy row before applying it to real data.'),
      },
    ],
  },
  {
    id: 'zapier',
    name: 'Zapier',
    officialUrl: 'https://zapier.com/',
    category: 'automation',
    status: 'published',
    pricingType: 'freemium',
    usableForFree: true,
    lastVerifiedAt: '2026-12-27',
    difficulty: ['regular', 'experienced'],
    goals: ['save_time', 'grow_business', 'solve_problem'],
    tasks: ['automation', 'organization', 'marketing'],
    roles: ['business_owner', 'freelancer', 'employee', 'technical'],
    ecosystemTags: ['office_email', 'google_workspace', 'microsoft_365', 'spreadsheets'],
    editorialPriority: 0,
    safetyNotes: C('אוטומציה על נתוני לקוחות דורשת בדיקת הרשאות, פרטיות ובעלות על התהליך.', 'Automation involving customer data requires permission, privacy review and process ownership.'),
    useCases: [
      {
        id: 'zapier-first-flow',
        tasks: ['automation', 'organization'],
        goals: ['save_time', 'grow_business', 'solve_problem'],
        experiences: ['regular', 'experienced'],
        headline: C('לאמן אוטומציה קטנה ראשונה', 'Set up a first small automation'),
        reason: C('מתאים לשלב הבא כשכבר מזהים משימה חוזרת בין כלים קיימים.', 'Fits the next step once you can name a repeated task moving between existing tools.'),
        exercise: C('מפו תהליך אחד: טריגר, קלט, פלט ובדיקה. רק אחר כך בונים Zap קטן עם נתוני דמה.', 'Map one process: trigger, input, output and check. Only then build a small Zap with dummy data.'),
        samplePrompt: C('אני רוצה לאמן את התהליך הבא: כש[אירוע] קורה, אני רוצה ש[תוצאה] תקרה אוטומטית. מה הטריגר והפעולה המינימליים, ומה לבדוק לפני ההפעלה?', 'I want to automate this process: when [event] happens, I want [result] to happen automatically. What is the minimal trigger and action, and what should I check before enabling?'),
        expectedOutput: C('מפת טריגר-פעולה מינימלית ורשימת בדיקות לפני הפעלה.', 'A minimal trigger-action map and a checklist to run before enabling.'),
        reviewStep: C('הריצו את ה-Zap עם נתוני דמה פעם אחת וודאו שהפלט מדויק לפני הפעלה אמיתית.', 'Run the Zap once with dummy data and verify the output is accurate before enabling it for real.'),
      },
    ],
  },
];

export const AI_STARTER_RESOURCE_TAGS: Record<string, Omit<ContentResource, 'id' | 'title' | 'canonicalUrl' | 'status' | 'format' | 'locale' | 'updatedAt' | 'parentPostId' | 'alternateLanguage'>> = {
  'field-guide-v2': {
    goals: ['understand', 'create', 'solve_problem'],
    tasks: ['writing', 'research', 'organization'],
    roles: ROLES.slice(),
    experienceLevels: ['tried', 'regular'],
    toolIds: ['chatgpt', 'claude', 'gemini'],
  },
  'how-to-spot-false-ai-promises': {
    goals: ['understand', 'career', 'grow_business'],
    tasks: ['research'],
    roles: ROLES.slice(),
    experienceLevels: ['none', 'tried'],
    toolIds: [],
  },
  'what-to-automate-first': {
    goals: ['save_time', 'grow_business'],
    tasks: ['automation', 'organization'],
    roles: ['business_owner', 'freelancer', 'employee', 'technical'],
    experienceLevels: ['regular', 'experienced'],
    toolIds: ['zapier', 'microsoft-copilot'],
  },
  '10-things-every-vibe-coder-should-know': {
    goals: ['understand', 'create', 'solve_problem'],
    tasks: ['automation', 'research'],
    roles: ['technical', 'job_seeker', 'creative'],
    experienceLevels: ['tried', 'regular', 'experienced'],
    toolIds: ['claude', 'chatgpt'],
  },
  'ai-design-field-guide': {
    goals: ['create', 'understand'],
    tasks: ['design', 'marketing'],
    roles: ['creative', 'freelancer', 'business_owner', 'educator_student'],
    experienceLevels: ['tried', 'regular'],
    toolIds: ['canva', 'chatgpt', 'gemini'],
  },
  'claude-code-multiplier': {
    goals: ['save_time', 'solve_problem', 'create'],
    tasks: ['automation', 'writing'],
    roles: ['technical'],
    experienceLevels: ['regular', 'experienced'],
    toolIds: ['claude'],
  },
  'pi-coding-agent-ai-agent-harness-local-models': {
    goals: ['understand', 'solve_problem', 'create'],
    tasks: ['automation', 'research'],
    roles: ['technical'],
    experienceLevels: ['regular', 'experienced'],
    toolIds: ['claude', 'chatgpt'],
  },
  'free-ai-model-slow-great-result': {
    goals: ['understand', 'create', 'solve_problem'],
    tasks: ['automation', 'research', 'writing'],
    roles: ROLES.slice(),
    experienceLevels: ['tried', 'regular'],
    toolIds: ['chatgpt', 'claude', 'gemini'],
  },
  'vibe-coding-open-source-resource-guide': {
    goals: ['create', 'grow_business', 'solve_problem'],
    tasks: ['automation', 'design'],
    roles: ['business_owner', 'freelancer', 'technical', 'creative'],
    experienceLevels: ['regular', 'experienced'],
    toolIds: ['chatgpt', 'claude'],
  },
};

function includesAny<T extends string>(selected: readonly T[], values: readonly T[] | undefined): number {
  if (!values?.length) return 0;
  const set = new Set(selected);
  return values.reduce((count, value) => count + (set.has(value) ? 1 : 0), 0);
}

function firstValue<T extends string>(value: unknown, allowed: readonly T[]): T | null {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? value as T : null;
}

function arrayValues<T extends string>(value: unknown, allowed: readonly T[]): T[] {
  if (!Array.isArray(value)) return [];
  const allowedSet = new Set<string>(allowed);
  return [...new Set(value.filter((item): item is string => typeof item === 'string' && allowedSet.has(item)))] as T[];
}

export function emptyAiStarterAnswers(): WizardAnswers {
  return {
    schemaVersion: AI_STARTER_SCHEMA_VERSION,
    goals: [],
    primaryGoal: null,
    role: null,
    tasks: [],
    primaryTask: null,
    experience: null,
    budget: null,
    learningFormats: [],
    existingEcosystems: [],
    existingAiToolIds: [],
  };
}

export function normalizeAiStarterAnswers(value: unknown): WizardAnswers {
  const source = value && typeof value === 'object' ? value as Partial<WizardAnswers> : {};
  const goals = arrayValues(source.goals, GOALS);
  const tasks = arrayValues(source.tasks, TASKS);
  const ecosystems = arrayValues(source.existingEcosystems, ECOSYSTEMS);
  const primaryGoal = firstValue(source.primaryGoal, GOALS);
  const primaryTask = firstValue(source.primaryTask, TASKS);
  return {
    schemaVersion: AI_STARTER_SCHEMA_VERSION,
    goals,
    primaryGoal: primaryGoal && goals.includes(primaryGoal) ? primaryGoal : null,
    role: firstValue(source.role, ROLES),
    tasks,
    primaryTask: primaryTask && tasks.includes(primaryTask) ? primaryTask : null,
    experience: firstValue(source.experience, EXPERIENCES),
    budget: firstValue(source.budget, BUDGETS),
    learningFormats: arrayValues(source.learningFormats, FORMATS),
    existingEcosystems: ecosystems.includes('unknown') ? ['unknown'] : ecosystems,
    existingAiToolIds: arrayValues(source.existingAiToolIds, AI_STARTER_TOOLS.map((tool) => tool.id)),
  };
}

function isFresh(entry: ToolCatalogEntry, now: Date, reviewDays: number): boolean {
  if (!entry.lastVerifiedAt) return false;
  const reviewed = new Date(entry.lastVerifiedAt);
  if (Number.isNaN(reviewed.getTime())) return false;
  return now.getTime() - reviewed.getTime() <= reviewDays * 24 * 60 * 60 * 1000;
}

function isEligible(entry: ToolCatalogEntry, answers: WizardAnswers, now: Date, reviewDays: number): boolean {
  if (entry.status !== 'published' || !isFresh(entry, now, reviewDays)) return false;
  if (answers.budget === 'free' && (!entry.usableForFree || entry.pricingType === 'paid' || entry.pricingType === 'unknown')) return false;
  if ((answers.experience === 'none' || answers.experience === 'tried') && !entry.difficulty.includes(answers.experience)) return false;
  return entry.useCases.length > 0;
}

function scoreUseCase(useCase: UseCase, answers: WizardAnswers): number {
  let score = includesAny(answers.tasks, useCase.tasks) * SCORE.task;
  score += includesAny(answers.goals, useCase.goals) * SCORE.goal;
  if (answers.primaryTask && useCase.tasks.includes(answers.primaryTask)) score += SCORE.primaryTask;
  if (answers.primaryGoal && useCase.goals.includes(answers.primaryGoal)) score += SCORE.primaryGoal;
  score += answers.role && useCase.roles?.includes(answers.role) ? SCORE.role : 0;
  score += answers.experience && useCase.experiences?.includes(answers.experience) ? SCORE.experience : 0;
  score += (answers.experience === 'none' || answers.experience === 'tried') && (!useCase.experiences || useCase.experiences.includes(answers.experience)) ? SCORE.beginnerUseCase : 0;
  return score;
}

function bestUseCase(entry: ToolCatalogEntry, answers: WizardAnswers): { useCase: UseCase; score: number } | null {
  let best: { useCase: UseCase; score: number } | null = null;
  for (const useCase of entry.useCases) {
    const score = scoreUseCase(useCase, answers);
    if (score <= 0) continue;
    if (!best || score > best.score || (score === best.score && useCase.id < best.useCase.id)) best = { useCase, score };
  }
  return best;
}

function toolScore(entry: ToolCatalogEntry, answers: WizardAnswers, useCase: UseCase, useCasePoints: number): { score: number; signals: string[] } {
  const signals: string[] = [];
  let score = useCasePoints;
  const taskMatches = includesAny(answers.tasks, entry.tasks);
  const goalMatches = includesAny(answers.goals, entry.goals);
  const ecosystemMatches = includesAny(answers.existingEcosystems, entry.ecosystemTags);
  if (taskMatches) signals.push(`${taskMatches} task match${taskMatches === 1 ? '' : 'es'}`);
  if (answers.primaryTask && entry.tasks.includes(answers.primaryTask)) signals.push('primary task');
  if (goalMatches) signals.push(`${goalMatches} goal match${goalMatches === 1 ? '' : 'es'}`);
  if (answers.primaryGoal && entry.goals.includes(answers.primaryGoal)) signals.push('primary goal');
  if (answers.role && entry.roles.includes(answers.role)) {
    score += SCORE.role;
    signals.push('role');
  }
  if (answers.experience && entry.difficulty.includes(answers.experience)) {
    score += SCORE.experience;
    signals.push('experience');
  }
  const ecosystemPoints = Math.min(ecosystemMatches * SCORE.ecosystem, SCORE.ecosystemMax);
  if (ecosystemPoints) {
    score += ecosystemPoints;
    signals.push('existing tools');
  }
  if (answers.existingAiToolIds.includes(entry.id)) {
    score += useCase.id.includes('advanced') || useCase.id.includes('technical') || useCase.id.includes('first-flow') ? SCORE.existingToolNewUse : SCORE.existingToolKnown;
    signals.push('already used');
  }
  score += Math.min(Math.max(entry.editorialPriority, 0), 2);
  return { score, signals };
}

function catalogRecommendations(answers: WizardAnswers, now = new Date(), reviewDays = AI_STARTER_REVIEW_DAYS): Recommendation[] {
  const noSignals = !answers.goals.length && !answers.tasks.length && !answers.role;
  const fallbackIds = ['chatgpt', 'gemini-notebook', 'canva'];
  const candidates = noSignals
    ? AI_STARTER_TOOLS.filter((tool) => fallbackIds.includes(tool.id))
    : AI_STARTER_TOOLS;

  const ranked = candidates
    .filter((entry) => isEligible(entry, answers, now, reviewDays))
    .map((entry) => {
      const match = bestUseCase(entry, answers) ?? (noSignals && entry.useCases[0] ? { useCase: entry.useCases[0], score: 1 } : null);
      if (!match) return null;
      const scored = toolScore(entry, answers, match.useCase, match.score);
      return { entry, useCase: match.useCase, signals: scored.signals, score: scored.score };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => b.score - a.score || b.entry.editorialPriority - a.entry.editorialPriority || a.entry.id.localeCompare(b.entry.id));

  const primary = ranked[0];
  if (!primary) return [];
  const primaryScore = primary.score;

  const remaining = ranked.slice(1);
  const usedCategories = new Set([primary.entry.category]);
  const complementary = remaining.find((item) =>
    !usedCategories.has(item.entry.category) &&
    item.score >= SCORE.complementaryFloor &&
    item.score >= primaryScore * SCORE.complementaryShare);
  if (complementary) usedCategories.add(complementary.entry.category);

  const alternative = remaining.find((item) =>
    item !== complementary &&
    item.entry.category === primary.entry.category &&
    item.entry.id !== primary.entry.id &&
    item.score >= primaryScore * SCORE.alternativeShare);

  const build = (item: typeof primary, role: Recommendation['role']): Recommendation => ({
    toolId: item.entry.id,
    useCaseId: item.useCase.id,
    role,
    name: item.entry.name,
    officialUrl: item.entry.officialUrl,
    category: item.entry.category,
    pricingType: item.entry.pricingType,
    usableForFree: item.entry.usableForFree,
    lastVerifiedAt: item.entry.lastVerifiedAt,
    headline: item.useCase.headline ?? item.useCase.reason,
    reason: item.useCase.reason,
    exercise: item.useCase.exercise,
    samplePrompt: item.useCase.samplePrompt ?? item.useCase.exercise,
    expectedOutput: item.useCase.expectedOutput ?? item.useCase.exercise,
    reviewStep: item.useCase.reviewStep ?? item.useCase.exercise,
    followUpExercise: item.useCase.followUpExercise,
    riskNote: item.useCase.riskNote ?? item.entry.safetyNotes,
    matchedSignals: item.signals,
    score: item.score,
  });

  const selected = [build(primary, 'primary')];
  if (complementary) selected.push(build(complementary, 'complementary'));
  if (alternative) selected.push(build(alternative, 'alternative'));
  return selected;
}

function resourceScore(resource: ContentResource, answers: WizardAnswers, toolIds: string[]): { topical: number; total: number } {
  const taskMatches = includesAny(answers.tasks, resource.tasks);
  const goalMatches = includesAny(answers.goals, resource.goals);
  const toolMatches = includesAny(toolIds, resource.toolIds);
  const experienceMatch = answers.experience && resource.experienceLevels.includes(answers.experience) ? 1 : 0;
  const roleMatch = answers.role && resource.roles.includes(answers.role) ? 1 : 0;
  const formatMatch = answers.learningFormats.length && (
    (resource.format === 'post' || resource.format === 'guide') && answers.learningFormats.includes('read') ||
    resource.format === 'podcast' && answers.learningFormats.includes('listen') ||
    resource.format === 'video' && answers.learningFormats.includes('watch') ||
    resource.format === 'exercise' && answers.learningFormats.includes('practice')
  ) ? 1 : 0;
  const primaryTaskMatch = answers.primaryTask && resource.tasks.includes(answers.primaryTask) ? 2 : 0;
  const primaryGoalMatch = answers.primaryGoal && resource.goals.includes(answers.primaryGoal) ? 2 : 0;
  const topical = taskMatches * 4 + goalMatches * 3 + toolMatches * 3 + experienceMatch * 2 + roleMatch + primaryTaskMatch + primaryGoalMatch;
  return { topical, total: topical + formatMatch * 2 };
}

export function rankAiStarterResources(resources: ContentResource[], answers: WizardAnswers, toolIds: string[], locale: AiStarterLocale): ContentResource[] {
  return rankResources(resources, answers, toolIds, locale);
}

const GOAL_TEXT: Record<Goal, Localized> = {
  save_time: C('לחסוך זמן בעבודה', 'saving time at work'),
  understand: C('להבין על מה מדובר', 'understanding what AI is about'),
  solve_problem: C('לפתור בעיה ספציפית', 'solving a specific problem'),
  grow_business: C('לקדם עסק או שירות', 'growing a business or service'),
  career: C('להתקדם בקריירה או בלימודים', 'moving a career or studies forward'),
  create: C('ליצור תוכן ויזואלי או כתוב', 'creating written or visual content'),
};

const TASK_TEXT: Record<Task, Localized> = {
  writing: C('כתיבה ומיילים', 'writing and emails'),
  organization: C('סדר וארגון', 'organization and planning'),
  research: C('לימוד ומחקר', 'learning and research'),
  design: C('עיצוב ומצגות', 'design and presentations'),
  marketing: C('שיווק ותוכן', 'marketing and content'),
  automation: C('אוטומציה וכלים טכניים', 'automation and technical tools'),
};

const EXPERIENCE_TEXT: Record<Experience, Localized> = {
  none: C('עוד לא ניסיתם כלי AI', 'you have not tried AI tools yet'),
  tried: C('ניסיתם כלי AI פה ושם', 'you have tried AI tools here and there'),
  regular: C('אתם משתמשים בכלי AI באופן קבוע', 'you use AI tools regularly'),
  experienced: C('אתם מרגישים בנוח לבחור ולשלב כלים', 'you are comfortable choosing and combining tools'),
};

function buildSummary(answers: WizardAnswers, assumedStarter: boolean): Localized {
  if (assumedStarter) {
    return C('זו תוכנית התחלה כללית, כי דילגתם על רוב השאלות. אפשר לחזור ולדייק אותה בכל שלב.', 'This is a general starter plan because most questions were skipped. You can go back and refine it at any step.');
  }
  const goal = GOAL_TEXT[answers.primaryGoal ?? answers.goals[0] ?? 'understand'];
  const task = answers.primaryTask ? TASK_TEXT[answers.primaryTask] : answers.tasks[0] ? TASK_TEXT[answers.tasks[0]] : null;
  const experience = answers.experience ? EXPERIENCE_TEXT[answers.experience] : null;
  return C(
    `המיקוד שלכם: ${goal.he}${task ? `, בעיקר סביב ${task.he}` : ''}${experience ? `, ו${experience.he}` : ''}. ההמלצה הראשונה למטה היא הצעד הראשון — התחילו בה.`,
    `Your focus: ${goal.en}${task ? `, mainly around ${task.en}` : ''}${experience ? `, and ${experience.en}` : ''}. The first recommendation below is your starting move — begin there.`,
  );
}

export function createAiStarterRoadmap(
  rawAnswers: unknown,
  resources: ContentResource[] = [],
  options: { now?: Date; reviewDays?: number; locale?: AiStarterLocale } = {},
): Roadmap {
  const answers = normalizeAiStarterAnswers(rawAnswers);
  const recommendations = catalogRecommendations(answers, options.now, options.reviewDays);
  const assumedStarter = !answers.goals.length && !answers.tasks.length && !answers.role;
  const locale = options.locale ?? 'he';
  const primary = recommendations.find((item) => item.role === 'primary') ?? recommendations[0];
  const complementary = recommendations.find((item) => item.role === 'complementary');
  const alternative = recommendations.find((item) => item.role === 'alternative');
  const practice = recommendations.find((item) => item !== primary) ?? primary;

  const practiceExercise = practice?.exercise ?? C('חזרו על אותה משימה עם כלי שני ובחרו את התוצאה המדויקת יותר.', 'Repeat the task in a second tool and choose the more accurate result.');

  const plan: RoadmapStage[] = [
    {
      stage: 1,
      title: C('ימים 1–2 · תוצאה ראשונה', 'Days 1–2 · First result'),
      exercise: primary?.exercise ?? C('נסו משימה אחת קטנה ולא רגישה בכלי הראשון.', 'Try one small, non-sensitive task in the first tool.'),
      toolId: primary?.toolId,
    },
    {
      stage: 2,
      title: C('ימים 3–4 · משימה אמיתית', 'Days 3–4 · A real task'),
      exercise: complementary && complementary !== primary
        ? complementary.exercise
        : C('קחו משימה אמיתית מהשבוע שלכם והריצו אותה עם אותו פרומפט, עד שהתוצאה שמישה בעבודה.', 'Take a real task from your week and run it through the same prompt until the result is usable at work.'),
      toolId: complementary?.toolId ?? primary?.toolId,
    },
    {
      stage: 3,
      title: C('ימים 5–7 · שגרה שעובדת', 'Days 5–7 · A working routine'),
      exercise: primary
        ? primary.followUpExercise ?? practiceExercise
        : C('שמרו את הפרומפט והבדיקה שעבדו כתהליך קבוע.', 'Save the prompt and the check that worked as a repeatable process.'),
      toolId: primary?.toolId ?? alternative?.toolId,
    },
  ];

  if (primary) primary.roleInPlan = C('הכלי הראשי שלכם לשבוע הראשון', 'Your main tool for the first week');
  if (complementary) complementary.roleInPlan = C('משלים את הכלי הראשי במשימה אחרת', 'Complements your main tool on another task');
  if (alternative) alternative.roleInPlan = C('חלופה אם הכלי הראשי לא זמין או לא מתאים', 'An alternative if the main tool is unavailable or not a fit');

  const content = rankResources(resources, answers, recommendations.map((item) => item.toolId), locale);
  return {
    engineVersion: AI_STARTER_ENGINE_VERSION,
    catalogVersion: AI_STARTER_CATALOG_VERSION,
    profileSummary: buildSummary(answers, assumedStarter),
    recommendations,
    plan,
    contentIds: content.map((resource) => resource.id),
    assumedStarter,
  };
}

export function rankResources(resources: ContentResource[], answers: WizardAnswers, toolIds: string[], locale: AiStarterLocale): ContentResource[] {
  const localized = resources.filter((resource) => resource.status === 'published' && resource.locale === locale);
  const ranked = localized
    .map((resource) => ({ resource, scores: resourceScore(resource, answers, toolIds) }))
    .filter(({ scores }) => scores.topical >= 3)
    .sort((a, b) => b.scores.total - a.scores.total || b.resource.updatedAt.localeCompare(a.resource.updatedAt));

  const seenParents = new Set<string>();
  const selected: ContentResource[] = [];
  for (const { resource } of ranked) {
    const parent = resource.parentPostId ?? resource.id;
    if (seenParents.has(parent)) continue;
    seenParents.add(parent);
    selected.push(resource);
    if (selected.length === 3) break;
  }
  return selected;
}
