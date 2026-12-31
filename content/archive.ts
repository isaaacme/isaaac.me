import { renderArticleHtml, type ArticleFaq, type ArticleFaqEntry } from './articles';
import manifest from './archive-content.json';
import { extraLanguageAlternates, siteUrl } from '@/lib/seo';

export type ArchiveLocale = 'ru' | 'es';
export type ArchivePageType = 'home' | 'resources';

export type ArchiveArticleMeta = {
  id: string;
  locale: ArchiveLocale;
  slug: string;
  sourceSlug: string;
  seoTitle: string;
  title: string;
  description: string;
  excerpt: string;
  kind: string;
  date?: string;
  youtubeId?: string;
  spotifyId?: string;
  bodyFile: string;
};

export type ArchivePageMeta = {
  id: string;
  locale: ArchiveLocale;
  type: ArchivePageType;
  path: string;
  seoTitle: string;
  title: string;
  description: string;
  excerpt?: string;
  bodyFile: string;
};

export type ArchiveArticle = ArchiveArticleMeta & {
  html: string;
  faq?: ArticleFaq;
};

export type ArchivePage = ArchivePageMeta & {
  html: string;
};

const data = manifest as unknown as {
  articles: ArchiveArticleMeta[];
  pages: ArchivePageMeta[];
};

const files = (
  import.meta as ImportMeta & {
    glob: (p: string, o: Record<string, unknown>) => Record<string, string>;
  }
).glob('./archive/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function markdownFile(bodyFile: string): string {
  const key = `./archive/${bodyFile}`;
  const raw = files[key];
  if (!raw) throw new Error(`Missing archive markdown file: ${key}`);
  return raw;
}

function splitArchiveFaq(body: string, locale: ArchiveLocale): { body: string; faq?: ArticleFaq } {
  const heading = locale === 'ru' ? '## Частые вопросы' : '## Preguntas frecuentes';
  const headingIndex = body.indexOf(heading);
  if (headingIndex === -1) return { body };

  const before = body.slice(0, headingIndex).trim();
  const after = body.slice(headingIndex + heading.length).trim();
  const blocks = after.split(/\n{2,}/);
  const items: ArticleFaqEntry[] = [];
  let index = 0;

  while (index < blocks.length && blocks[index].trim().startsWith('**')) {
    const block = blocks[index].trim();
    const end = block.indexOf('**', 2);
    if (end <= 2) break;
    const q = block.slice(2, end).trim();
    const a = block.slice(end + 2).trim();
    if (!q || !a) break;
    items.push({ q, a });
    index += 1;
  }

  if (!items.length) return { body };
  const rest = blocks.slice(index).join('\n\n').trim();
  return {
    body: `${before}${rest ? `\n\n${rest}` : ''}`,
    faq: {
      title: locale === 'ru' ? 'Частые вопросы' : 'Preguntas frecuentes',
      jsonLd: true,
      items,
    },
  };
}

export const archiveArticles: ArchiveArticle[] = data.articles.map((article) => {
  const { body, faq } = splitArchiveFaq(markdownFile(article.bodyFile), article.locale);
  return {
    ...article,
    html: renderArticleHtml(body),
    ...(faq ? { faq } : {}),
  };
});

export const archivePages: ArchivePage[] = data.pages.map((page) => ({
  ...page,
  html: renderArticleHtml(markdownFile(page.bodyFile)),
}));

export function getArchiveArticle(locale: ArchiveLocale, slug: string): ArchiveArticle | undefined {
  return archiveArticles.find((article) => article.locale === locale && article.slug === slug);
}

export function getArchiveArticles(locale: ArchiveLocale): ArchiveArticle[] {
  return archiveArticles.filter((article) => article.locale === locale);
}

export function getArchivePage(locale: ArchiveLocale, type: ArchivePageType): ArchivePage | undefined {
  return archivePages.find((page) => page.locale === locale && page.type === type);
}

export function archiveArticlePath(article: Pick<ArchiveArticleMeta, 'locale' | 'slug'>): string {
  return `/${article.locale}/resources/${article.slug}`;
}

export function archiveArticleUrl(article: Pick<ArchiveArticleMeta, 'locale' | 'slug'>): string {
  return `${siteUrl}${archiveArticlePath(article)}`;
}

export function archiveArticleLanguages(article: ArchiveArticleMeta): Record<string, string> {
  const sourcePath = `/posts/${article.sourceSlug}`;
  return {
    he: `${siteUrl}${sourcePath}`,
    en: `${siteUrl}/en${sourcePath}`,
    ...extraLanguageAlternates(sourcePath),
    'x-default': `${siteUrl}${sourcePath}`,
  };
}

export const archiveUi = {
  ru: {
    skipLink: 'Перейти к содержанию',
    home: 'Главная',
    articles: 'Статьи',
    contact: 'Связаться',
    contactNote: 'Основной сайт и условия услуг доступны на иврите и английском. Язык консультации уточните заранее.',
    mainNav: 'Навигация по русскому разделу',
    back: 'Все статьи на русском',
    languageLabel: 'Читать на другом языке',
    mediaTitle: 'Материалы к статье',
    video: 'Видео к статье (на иврите, создано с помощью ИИ)',
    podcast: 'Подкаст к статье (на иврите)',
    mediaNote: 'Аудио и видео являются дополнительными материалами на иврите; текст этой статьи переведён на русский язык.',
    footerTitle: 'Русский раздел isaaac/ai',
    footerText: 'Избранные материалы об ИИ, дизайне, разработке сайтов и техническом SEO.',
    hebrewMain: 'Основной сайт на иврите',
    englishMain: 'English site',
    current: 'текущий язык',
  },
  es: {
    skipLink: 'Saltar al contenido',
    home: 'Inicio',
    articles: 'Artículos',
    contact: 'Contacto',
    contactNote: 'La web principal y las condiciones de los servicios están disponibles en hebreo e inglés. Confirma el idioma de la consulta antes de reservar.',
    mainNav: 'Navegación de la sección en español',
    back: 'Todos los artículos en español',
    languageLabel: 'Leer en otro idioma',
    mediaTitle: 'Materiales del artículo',
    video: 'Vídeo del artículo (en hebreo, creado con IA)',
    podcast: 'Pódcast del artículo (en hebreo)',
    mediaNote: 'El audio y el vídeo son materiales complementarios en hebreo; el texto de este artículo está en español.',
    footerTitle: 'Sección en español de isaaac/ai',
    footerText: 'Artículos seleccionados sobre IA, diseño, desarrollo web y herramientas digitales.',
    hebrewMain: 'Sitio principal en hebreo',
    englishMain: 'English site',
    current: 'idioma actual',
  },
} as const;
