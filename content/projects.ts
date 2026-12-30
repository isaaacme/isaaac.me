export type ProjectImage = {
  src: string;
  alt: string;
  role: string;
  width: number | null;
  height: number | null;
};

export type ProjectCopy = {
  title: string;
  seoTitle?: string;
  subtitle: string;
  description: string;
  /** Shorter search-result description when `description` is too long for a snippet. */
  seoDescription?: string;
  services: string[];
};

export type Project = {
  slug: string;
  he: ProjectCopy;
  en: ProjectCopy;
  images: ProjectImage[];
  links: string[];
};

export const projects: Project[] = [
  {
    "slug": "alchemiq",
    "he": {
      "title": "Alchemiq",
      "seoTitle": "Alchemiq: פיתוח אתר וורדפרס לחברת ניתוח חדשות",
      "subtitle": "חברת AI בתחום ניתוח חדשות שמסייע בהבנת תוכן ומפחית דיסאינפורמציה",
      "description": "פרויקט זה כלל פיתוח אתר וורדפרס עם תשתית SEO ייחודית בתחום החדשות, המותאמת לשיפור נראות במנועי חיפוש. כמו כן, נערכה הכנה לחיבור API לצורך אינטגרציה עתידית. במסגרת הפרויקט, גם פותחו חומרים גרפיים שונים, כולל מצגות, במטרה לתמוך בקמפיינים השיווקיים של האתר.",
      "seoDescription": "פיתוח אתר וורדפרס עם תשתית SEO ייעודית לתחום החדשות, הכנה לחיבור API לאינטגרציה עתידית, וחומרים גרפיים ומצגות לקמפיינים של האתר.",
      "services": [
        "פיתוח אתרי אינטרנט",
        "עיצוב חוויית משתמש"
      ]
    },
    "en": {
      "title": "Alchemiq",
      "seoTitle": "Alchemiq: WordPress development for an AI news company",
      "subtitle": "An AI news-analysis company that helps understand content and reduce disinformation",
      "description": "The project included developing a WordPress site with a unique SEO infrastructure for the news domain, built to improve search visibility. An API connection was prepared for future integration, and various graphic materials, including presentations, were produced to support the site's marketing campaigns.",
      "seoDescription": "A WordPress site with SEO infrastructure built for the news domain, prepared for future API integration, plus presentations and graphics for its campaigns.",
      "services": [
        "Website development",
        "UX design"
      ]
    },
    "images": [
      {
        "src": "/images/projects/alchemiq/Slide-16_9-24.jpg",
        "alt": "Alchemiq",
        "role": "featured",
        "width": 1600,
        "height": 793
      },
      {
        "src": "/images/projects/alchemiq/0.jpg",
        "alt": "Alchemiq, 1",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/alchemiq/Slide-16_9-10.jpg",
        "alt": "Alchemiq, 2",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/alchemiq/Slide-16_9-12.jpg",
        "alt": "Alchemiq, 3",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/alchemiq/Slide-16_9-16.jpg",
        "alt": "Alchemiq, 4",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/alchemiq/Slide-16_9-17.jpg",
        "alt": "Alchemiq, 5",
        "role": "gallery",
        "width": null,
        "height": null
      }
    ],
    "links": [
      "https://www.alchemiq.ai/"
    ]
  },
  {
    "slug": "cheetah-restaurant",
    "he": {
      "title": "Cheetah Restaurant",
      "seoTitle": "Cheetah Restaurant: עיצוב דפי נחיתה למפיצי מזון",
      "subtitle": "אפליקצית איקומרס עבור מפיצי מזון",
      "description": "כמעצב מרקטינג עסקתי בפיתוח של תוצרי מרקטינג דיגיטליים שכלל עיצוב ופיתוח של אתרים ודפי נחיתה אינטראקטיביים, פיתוח גרפי והתאמה של המותג ויצירת תקשורת שוטפת עם קהל היעד",
      "seoDescription": "כמעצב מרקטינג עיצבתי ופיתחתי אתרים ודפי נחיתה אינטראקטיביים לצ׳יטה, התאמתי את המותג ויצרתי תקשורת שוטפת עם קהל היעד.",
      "services": []
    },
    "en": {
      "title": "Cheetah Restaurant",
      "seoTitle": "Cheetah Restaurant: Landing page design for food distribution",
      "subtitle": "An e-commerce app for food distributors",
      "description": "As a marketing designer I developed digital marketing assets including design and development of interactive websites and landing pages, graphic development and brand adaptation, and ongoing communication with the target audience.",
      "seoDescription": "As a marketing designer I designed and built interactive websites and landing pages, adapted the brand and created ongoing communication with the audience.",
      "services": []
    },
    "images": [
      {
        "src": "/images/projects/cheetah-restaurant/862shots_so.png",
        "alt": "Cheetah Restaurant",
        "role": "featured",
        "width": 1600,
        "height": 1280
      },
      {
        "src": "/images/projects/cheetah-restaurant/405shots_so-2-819x1024.png",
        "alt": "Cheetah Restaurant, 1",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/cheetah-restaurant/56shots_so-1-1-2-1024x819.png",
        "alt": "Cheetah Restaurant, 2",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/cheetah-restaurant/766shots_so-2-1024x819.png",
        "alt": "Cheetah Restaurant, 3",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/cheetah-restaurant/total-orders-scaled-11-1.webp",
        "alt": "Cheetah Restaurant, 4",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/cheetah-restaurant/total-items-count-scaled-2-1.webp",
        "alt": "Cheetah Restaurant, 5",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/cheetah-restaurant/total-spent-scaled-1-1.webp",
        "alt": "Cheetah Restaurant, 6",
        "role": "gallery",
        "width": null,
        "height": null
      }
    ],
    "links": []
  },
  {
    "slug": "bridgify",
    "he": {
      "title": "Bridgify",
      "seoTitle": "Bridgify: עיצוב חוויית משתמש למערכת תכנון טיולים",
      "subtitle": "פתרון טכני וויט לייבל עבור קמעונאים נסיעות לספק למטיילים שלהם מסלול טיול מותאם אישית ביעד",
      "description": "הפרויקט כלל עיצוב חווית משתמש לאפליקציית ווב, המיועדת למכירה לספקי טיולים ואטרקציות, עם דגש על נוחות השימוש וההתאמה לצרכים של המשתמשים.",
      "services": [
        "פיתוח אתרי אינטרנט",
        "עיצוב גרפי ומיתוג"
      ]
    },
    "en": {
      "title": "Bridgify",
      "seoTitle": "Bridgify: UX design for a travel planning app",
      "subtitle": "A white-label technical solution for travel retailers to offer their travelers a personalized itinerary at the destination",
      "description": "The project included UX design for a web app aimed at sale to tour and attraction providers, with emphasis on usability and fit to users' needs.",
      "services": [
        "Website development",
        "Graphic design & branding"
      ]
    },
    "images": [
      {
        "src": "/images/projects/bridgify/511shots_so.webp",
        "alt": "Bridgify",
        "role": "featured",
        "width": 1920,
        "height": 1440
      },
      {
        "src": "/images/projects/bridgify/505shots_so-1-1-1024x819.png",
        "alt": "Bridgify, 1",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/bridgify/818shots_so-1-1-1024x819.png",
        "alt": "Bridgify, 2",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/bridgify/560shots_so-3-1024x819.png",
        "alt": "Bridgify, 3",
        "role": "gallery",
        "width": null,
        "height": null
      }
    ],
    "links": [
      "https://bridgify.io/"
    ]
  },
  {
    "slug": "douglas-bloomberg",
    "he": {
      "title": "Douglas & Bloomberg",
      "seoTitle": "Douglas & Bloomberg: פלטפורמה למימון המונים",
      "subtitle": "חברת מימון המוני אירופאית",
      "description": "דאגלס ובלומברג מאפשרים תהליכי מימון המונים בין משקיעים פרטיים לבין החברות שבחרנו בהתבסס על החוסן והפוטנציאל שלהם.",
      "services": [
        "עיצוב חוויית משתמש"
      ]
    },
    "en": {
      "title": "Douglas & Bloomberg",
      "seoTitle": "Douglas & Bloomberg: Crowdfunding platform",
      "subtitle": "A European crowdfunding company",
      "description": "Douglas & Bloomberg enable crowdfunding processes between private investors and the companies we selected based on their strength and potential.",
      "services": [
        "UX design"
      ]
    },
    "images": [
      {
        "src": "/images/projects/douglas-bloomberg/dab0-1.webp",
        "alt": "Douglas &amp; Bloomberg",
        "role": "featured",
        "width": 2500,
        "height": 1786
      },
      {
        "src": "/images/projects/douglas-bloomberg/dab03-2048x1366-1-1.webp",
        "alt": "Douglas &amp; Bloomberg, 1",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/douglas-bloomberg/Earthcolor_-1.webp",
        "alt": "Douglas &amp; Bloomberg, 2",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/douglas-bloomberg/dab2-2048x1863-1-1.webp",
        "alt": "Douglas &amp; Bloomberg, 3",
        "role": "gallery",
        "width": null,
        "height": null
      }
    ],
    "links": []
  },
  {
    "slug": "enhance",
    "he": {
      "title": "Enhance",
      "seoTitle": "Enhance: מיתוג ופיתוח אתר Webflow למוצר תלת־ממד",
      "subtitle": "3D ויזואליזציה והתאמה אישית של מוצרים על המסך ובמציאות רבודה (AR) ליצרנים.",
      "description": "פרויקט המיתוג של iEnhance התמקד ב-3D ויזואליזציה והתאמה אישית של מוצרים במסך ובמציאות רבודה (AR) ליצרנים. עיצבתי לוגו, עדכנתי צבעים וטיפוגרפיה, ועבדתי על ממשק המשתמש. בנוסף, פיתחתי אתר בוובפלואו המציג את יכולות החברה בחדשנות ומקצועיות.",
      "seoDescription": "מיתוג ואתר Webflow ל-iEnhance, חברת ויזואליזציה בתלת־ממד והתאמה אישית של מוצרים במסך וב-AR: לוגו, צבעים, טיפוגרפיה וממשק משתמש.",
      "services": [
        "עיצוב חוויית משתמש",
        "פיתוח אתרי אינטרנט"
      ]
    },
    "en": {
      "title": "Enhance",
      "seoTitle": "Enhance: Branding and Webflow development for a 3D product",
      "subtitle": "3D visualization and product personalization on screen and in augmented reality (AR) for manufacturers.",
      "description": "The iEnhance branding project focused on 3D visualization and product personalization on screen and in AR for manufacturers. I designed a logo, updated colors and typography, and worked on the user interface. In addition, I built a Webflow site presenting the company's capabilities with innovation and professionalism.",
      "seoDescription": "Branding and a Webflow site for iEnhance, a 3D visualization and AR product-personalization company: logo, colors, typography and user interface.",
      "services": [
        "UX design",
        "Website development"
      ]
    },
    "images": [
      {
        "src": "/images/projects/enhance/enhance-2.webp",
        "alt": "Enhance",
        "role": "featured",
        "width": 2500,
        "height": 1905
      },
      {
        "src": "/images/projects/enhance/Poster.webp",
        "alt": "Enhance, 1",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/enhance/Letter-Poster.webp",
        "alt": "Enhance, 2",
        "role": "gallery",
        "width": null,
        "height": null
      }
    ],
    "links": []
  },
  {
    "slug": "feministit",
    "he": {
      "title": "Feministit",
      "seoTitle": "פמיניסטית: פיתוח אתר תוכן ואינדקס רב־לשוני",
      "subtitle": "פמיניסטית הוא מיזם תוכן פמיניסטי-קווירי המשמש מאגר מידע בדגש על צדק חברתי, פמיניזם, מגדר, להט\"ב וקוויריות - בעברית, בערבית ובאנגלית.",
      "description": "פמיניסטית הוא מיזם תוכן פמיניסטי-קווירי המשמש מאגר מידע בדגש על צדק חברתי, פמיניזם, מגדר, להט\"ב וקוויריות - בעברית, בערבית ובאנגלית. אתר אינדקס מורכב עם פיתוח פילטור והעלאת תוכן גולשים",
      "seoDescription": "אתר אינדקס מורכב למיזם התוכן הפמיניסטי-קווירי פמיניסטית, בעברית, בערבית ובאנגלית, עם פילטור מתקדם והעלאת תוכן גולשים.",
      "services": [
        "פיתוח אתרי אינטרנט"
      ]
    },
    "en": {
      "title": "Feministit",
      "seoTitle": "Feministit: Multilingual content and directory website",
      "subtitle": "Feministit is a feminist-queer content initiative serving as an information repository focused on social justice, feminism, gender, LGBTQ+ and queerness: in Hebrew, Arabic and English.",
      "description": "Feministit is a feminist-queer content initiative serving as an information repository focused on social justice, feminism, gender, LGBTQ+ and queerness: in Hebrew, Arabic and English. A complex index site with filter development and user-content upload.",
      "seoDescription": "A complex index site for Feministit, a feminist-queer content initiative in Hebrew, Arabic and English, with advanced filtering and user-submitted content.",
      "services": [
        "Website development"
      ]
    },
    "images": [
      {
        "src": "/images/projects/feministit/962shots_so.png",
        "alt": "Feministit",
        "role": "featured",
        "width": 1600,
        "height": 1600
      },
      {
        "src": "/images/projects/feministit/750shots_so-1-2-1024x1024.png",
        "alt": "Feministit, 1",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/feministit/316shots_so-5-1024x1024.png",
        "alt": "Feministit, 2",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/feministit/581shots_so-1-1024x1024.png",
        "alt": "Feministit, 3",
        "role": "gallery",
        "width": null,
        "height": null
      }
    ],
    "links": [
      "https://www.feministit.co.il/"
    ]
  },
  {
    "slug": "trek-market",
    "he": {
      "title": "Trek Market",
      "seoTitle": "טרק מרקט: עיצוב ופיתוח חנות וורדפרס לציוד טיולים",
      "subtitle": "חנות ציוד טיולים, מחנאות, נסיעות וספורט",
      "description": "פרויקט עדכון המיתוג, העיצוב והפיתוח של אתר האיקומרס טרק מרקט כלל שדרוג כולל של זהות המותג. האתר, המבוסס על וורדפרס, מציע חוויית קנייה נוחה עם קטלוג עשיר להזמנה אונליין במחירים אטרקטיביים.",
      "seoDescription": "מיתוג מחדש, עיצוב ופיתוח לאתר האיקומרס טרק מרקט: זהות מותג מעודכנת וחנות וורדפרס עם קטלוג עשיר וחוויית קנייה נוחה.",
      "services": [
        "פיתוח אתרי אינטרנט"
      ]
    },
    "en": {
      "title": "Trek Market",
      "seoTitle": "Trek Market: WordPress store design and development",
      "subtitle": "A store for hiking, camping, travel and sports equipment",
      "description": "The rebranding, design and development project of the Trek Market e-commerce site included a full upgrade of the brand identity. The WordPress-based site offers a convenient shopping experience with a rich catalog for online ordering at attractive prices.",
      "seoDescription": "Rebranding, design and development for the Trek Market e-commerce site: an updated brand identity and a WordPress store with a rich catalog.",
      "services": [
        "Website development"
      ]
    },
    "images": [
      {
        "src": "/images/projects/trek-market/336shots_so-1.png",
        "alt": "Trek Market",
        "role": "featured",
        "width": 1600,
        "height": 1280
      },
      {
        "src": "/images/projects/trek-market/514shots_so-2-1024x819.png",
        "alt": "Trek Market, 1",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/trek-market/screencapture-trekmarket-co-il-product-hoka-bondi-8-2023-01-16-20_17_25-1-1.webp",
        "alt": "Trek Market, 2",
        "role": "gallery",
        "width": null,
        "height": null
      },
      {
        "src": "/images/projects/trek-market/190shots_so-1-2-1024x819.png",
        "alt": "Trek Market, 3",
        "role": "gallery",
        "width": null,
        "height": null
      }
    ],
    "links": [
      "https://www.trekmarket.co.il/"
    ]
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
