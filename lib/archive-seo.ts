import type { Metadata } from 'next';
import {
  archiveArticleLanguages,
  archiveArticleUrl,
  type ArchiveArticleMeta,
  type ArchiveLocale,
  type ArchivePageMeta,
} from '@/content/archive';
import { siteName, siteUrl } from '@/lib/seo';

export const ARCHIVE_RESTORED_DATE = '2026-12-31';

function ogLocale(locale: ArchiveLocale): string {
  return locale === 'ru' ? 'ru_RU' : 'es_ES';
}

function metadataBase({
  canonical,
  title,
  description,
  image,
  imageAlt,
  locale,
  type,
  languages,
  publishedTime,
}: {
  canonical: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  locale: ArchiveLocale;
  type: 'website' | 'article';
  languages?: Record<string, string>;
  publishedTime?: string;
}): Metadata {
  const ogImage = `${siteUrl}${image}`;
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName,
      locale: ogLocale(locale),
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [{ url: ogImage, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: ogImage, alt: imageAlt }],
    },
  };
}

export function archiveArticleMetadata(article: ArchiveArticleMeta): Metadata {
  return metadataBase({
    canonical: archiveArticleUrl(article),
    title: article.seoTitle,
    description: article.description,
    image: `/og/posts-${article.sourceSlug}-${article.locale}.png`,
    imageAlt: `${article.title} — isaaac/ai`,
    locale: article.locale,
    type: 'article',
    languages: archiveArticleLanguages(article),
    publishedTime: article.date,
  });
}

export function archivePageMetadata(page: ArchivePageMeta): Metadata {
  const canonical = `${siteUrl}${page.path}`;
  return metadataBase({
    canonical,
    title: page.seoTitle,
    description: page.description,
    image: `/og/archive-${page.type}-${page.locale}.png`,
    imageAlt: `${page.title} — isaaac/ai`,
    locale: page.locale,
    type: 'website',
  });
}
