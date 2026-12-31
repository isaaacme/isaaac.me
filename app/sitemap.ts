import type { MetadataRoute } from 'next';
import {
  archiveArticleLanguages,
  archiveArticleUrl,
  archiveArticles,
  archivePages,
} from '@/content/archive';
import { ARCHIVE_RESTORED_DATE } from '@/lib/archive-seo';
import { getArticles, getArticleSlugs, parseFrontmatter } from '@/content/articles';
import spanishVisualArticleRaw from '@/content/articles/vibe-coding-visual-website-builders.es.md?raw';
import { projects } from '@/content/projects';
import { SERVICES_HE } from '@/content/services';
import { EDUCATION_SUBJECT_SLUGS } from '@/content/education';
import { absoluteUrl, extraLanguageAlternates } from '@/lib/seo';
import type { Locale } from '@/lib/locale';

const locales: Locale[] = ['he', 'en'];

function entries(
  path: string,
  priority: number,
  opts: { lastModified?: Date; locales?: Locale[] } = {},
): MetadataRoute.Sitemap {
  const active = opts.locales ?? locales;
  return active.map((locale) => ({
    url: absoluteUrl(locale, path),
    ...(opts.lastModified ? { lastModified: opts.lastModified } : {}),
    priority,
    alternates: {
      languages: {
        ...(Object.fromEntries(
          active.map((l) => [l, absoluteUrl(l, path)]),
        ) as Record<string, string>),
        ...extraLanguageAlternates(path),
      },
    },
  }));
}

function contentDate(value: string | undefined): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function latestDate(dates: (Date | undefined)[]): Date | undefined {
  const timestamps = dates.filter((date): date is Date => Boolean(date)).map((date) => date.getTime());
  return timestamps.length ? new Date(Math.max(...timestamps)) : undefined;
}

// Dates of the last material content change per route, in UTC.
// Update a date when you edit that page's content; never bump a date without a real edit,
// since Google ignores lastmod values that don't reflect actual changes.
const STATIC_LASTMOD: Record<string, string> = {
  '/': '2026-12-31',
  '/posts': '2026-12-30',
  '/projects': '2026-12-30',
  '/contact': '2026-12-30',
  '/privacy': '2026-12-26',
  '/accessibility': '2026-12-26',
  '/tools/site-move': '2026-12-26',
  '/tools/ai-starter': '2026-12-31',
  '/locations/netanya': '2026-12-31',
};

const SERVICE_LASTMOD: Record<string, string> = {
  websites: '2026-12-31',
  automation: '2026-12-31',
  'custom-development': '2026-12-31',
  'ai-training': '2026-12-29',
  'help-calls': '2026-12-26',
};

const EDUCATION_LASTMOD = '2026-12-31';

function staticDate(value: string | undefined): Date | undefined {
  return value ? contentDate(value) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const archiveLastModified = new Date(ARCHIVE_RESTORED_DATE);
  const spanishLastModified = latestDate([
    contentDate(parseFrontmatter(spanishVisualArticleRaw).data.date),
    archiveLastModified,
  ]);
  const spanishArticle: MetadataRoute.Sitemap = [
    {
      url: 'https://isaaac.me/es/resources/vibe-coding-visual-website-builders',
      ...(spanishLastModified ? { lastModified: spanishLastModified } : {}),
      priority: 0.7,
      alternates: {
        languages: {
          es: 'https://isaaac.me/es/resources/vibe-coding-visual-website-builders',
          ru: 'https://isaaac.me/ru/resources/vibe-coding-visual-website-builders',
          en: 'https://isaaac.me/en/posts/vibe-coding-visual-website-builders',
          he: 'https://isaaac.me/posts/vibe-coding-visual-website-builders',
          'x-default': 'https://isaaac.me/posts/vibe-coding-visual-website-builders',
        },
      },
    },
  ];

  const staticPaths: [string, number][] = [
    ['/', 1],
    ['/posts', 0.8],
    ['/projects', 0.8],
    ['/contact', 0.7],
    ['/privacy', 0.2],
    ['/accessibility', 0.2],
  ];

  const archiveHubEntries: MetadataRoute.Sitemap = archivePages.map((page) => {
    const url = `https://isaaac.me${page.path}`;
    return {
      url,
      lastModified: archiveLastModified,
      priority: page.type === 'home' ? 0.8 : 0.75,
      alternates: {
        languages: {
          [page.locale]: url,
          'x-default': url,
        },
      },
    };
  });
  const archiveArticleEntries: MetadataRoute.Sitemap = archiveArticles.map((article) => ({
    url: archiveArticleUrl(article),
    lastModified: archiveLastModified,
    priority: 0.7,
    alternates: {
      languages: archiveArticleLanguages(article),
    },
  }));

  const postSlugs = getArticleSlugs();
  const heArticles = getArticles('he');
  const enArticles = getArticles('en');
  const hePostSlugs = new Set(heArticles.map((a) => a.slug));
  const enPostSlugs = new Set(enArticles.map((a) => a.slug));
  const articleDates: Record<Locale, Map<string, string>> = {
    he: new Map(heArticles.map((a) => [a.slug, a.date])),
    en: new Map(enArticles.map((a) => [a.slug, a.date])),
  };

  return [
    ...spanishArticle,
    ...archiveHubEntries,
    ...archiveArticleEntries,
    ...staticPaths.flatMap(([path, priority]) => entries(path, priority, { lastModified: staticDate(STATIC_LASTMOD[path]) })),
    ...entries('/tools/site-move', 0.6, { lastModified: staticDate(STATIC_LASTMOD['/tools/site-move']) }),
    ...entries('/tools/ai-starter', 0.6, { lastModified: staticDate(STATIC_LASTMOD['/tools/ai-starter']) }),
    ...SERVICES_HE.flatMap((service) => entries(`/services/${service.slug}`, 0.8, { lastModified: staticDate(SERVICE_LASTMOD[service.slug]) })),
    ...EDUCATION_SUBJECT_SLUGS.flatMap((slug) => entries(`/services/${slug}`, 0.8, { lastModified: contentDate(EDUCATION_LASTMOD) })),
    ...entries('/locations/netanya', 0.8, { lastModified: staticDate(STATIC_LASTMOD['/locations/netanya']) }),
    ...projects.flatMap((p) => entries(`/projects/${p.slug}`, 0.7, { lastModified: contentDate('2026-12-30') })),
    ...postSlugs.flatMap((slug) => {
      const path = `/posts/${slug}`;
      const active: Locale[] = [
        ...(hePostSlugs.has(slug) ? (['he'] as const) : []),
        ...(enPostSlugs.has(slug) ? (['en'] as const) : []),
      ];
      const lastModified = latestDate(
        active.map((locale) => contentDate(articleDates[locale].get(slug))),
      );
      return entries(path, 0.6, { lastModified, locales: active });
    }),
  ];
}
