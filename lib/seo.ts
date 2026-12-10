import type { Metadata } from 'next';
import { localePath, type Locale } from './locale';

export const siteUrl = 'https://isaaac.me';
export const siteName = 'isaaac/ai';

export function absoluteUrl(locale: Locale, path: string): string {
  return `${siteUrl}${localePath(locale, path)}`;
}

const EXTRA_LANGUAGE_ALTERNATES: Record<string, Record<string, string>> = {
  '/posts/vibe-coding-visual-website-builders': {
    es: `${siteUrl}/es/resources/vibe-coding-visual-website-builders`,
  },
};

/** hreflang map for a path that exists in both locales. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    he: absoluteUrl('he', path),
    en: absoluteUrl('en', path),
    ...EXTRA_LANGUAGE_ALTERNATES[path],
    'x-default': absoluteUrl('he', path),
  };
}

export function extraLanguageAlternates(path: string): Record<string, string> {
  return EXTRA_LANGUAGE_ALTERNATES[path] ?? {};
}

// Posts with dedicated share cards ported from the previous site; the rest
// fall back to the generic posts card.
const POST_OG_IMAGES: Record<string, string> = {
  'technical-seo-guide': '/og/posts-technical-seo-guide.png',
  'technical-seo-checklist': '/og/posts-technical-seo-checklist.png',
  'ai-design-field-guide': '/og/posts-ai-design-field-guide.png',
  'claude-code-multiplier': '/og/posts-claude-code-multiplier.png',
  'design-clone-to-system': '/og/posts-design-clone-to-system.png',
  'field-guide-v2': '/og/posts-field-guide-v2.jpg',
  'free-ai-model-slow-great-result':
    '/og/posts-free-ai-model-slow-great-result.jpg',
  'vibe-coding-visual-website-builders':
    '/og/posts-vibe-coding-visual-website-builders.jpg',
};

export function postOgImage(slug: string): string {
  return POST_OG_IMAGES[slug] ?? '/og/posts.png';
}

type PageSeo = {
  locale: Locale;
  /** Locale-relative path, e.g. '/posts' or '/posts/some-slug'. */
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  imageAlt?: string;
  /** Path under /og/, e.g. '/og/posts.png'. Defaults to the home card. */
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  /** When the page exists in only one locale, restrict the hreflang map. */
  locales?: Locale[];
};

export function pageMetadata({
  locale,
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  imageAlt,
  image = '/og/home.png',
  type = 'website',
  publishedTime,
  locales,
}: PageSeo): Metadata {
  const url = absoluteUrl(locale, path);
  const languages = locales
    ? Object.fromEntries(locales.map((l) => [l, absoluteUrl(l, path)]))
    : languageAlternates(path);
  if (locales) {
    // x-default points at the Hebrew version when it exists, otherwise at the
    // page's only locale (e.g. English-only posts).
    const xDefaultLocale = locales.includes('he') ? 'he' : locales[0];
    languages['x-default'] = absoluteUrl(xDefaultLocale, path);
  }

  const ogImage = `${siteUrl}${image}`;
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url,
      siteName,
      locale: locale === 'he' ? 'he_IL' : 'en_US',
      alternateLocale: locale === 'he' ? 'en_US' : 'he_IL',
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt ?? resolvedOgTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [ogImage],
    },
  };
}
