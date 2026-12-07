import type { MetadataRoute } from 'next';
import { getArticles, getArticleSlugs } from '@/content/articles';
import { projects } from '@/content/projects';
import { SERVICES_HE } from '@/content/services';
import { absoluteUrl } from '@/lib/seo';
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
    lastModified: opts.lastModified,
    priority,
    alternates: {
      languages: Object.fromEntries(
        active.map((l) => [l, absoluteUrl(l, path)]),
      ) as Record<string, string>,
    },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const spanishArticle: MetadataRoute.Sitemap = [
    {
      url: 'https://isaaac.me/es/resources/vibe-coding-visual-website-builders',
      lastModified,
      priority: 0.7,
      alternates: {
        languages: {
          es: 'https://isaaac.me/es/resources/vibe-coding-visual-website-builders',
          en: 'https://isaaac.me/en/posts/vibe-coding-open-source-resource-guide',
          he: 'https://isaaac.me/posts/vibe-coding-open-source-resource-guide',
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

  const postSlugs = getArticleSlugs();
  const hePostSlugs = new Set(getArticles('he').map((a) => a.slug));
  const enPostSlugs = new Set(getArticles('en').map((a) => a.slug));

  return [
    ...spanishArticle,
    ...staticPaths.flatMap(([path, priority]) =>
      entries(path, priority, { lastModified }),
    ),
    ...SERVICES_HE.flatMap((service) =>
      entries(`/services/${service.slug}`, 0.8, { lastModified }),
    ),
    ...entries('/locations/netanya', 0.8, { lastModified, locales: ['he'] }),
    ...projects.flatMap((p) =>
      entries(`/projects/${p.slug}`, 0.7, { lastModified }),
    ),
    ...postSlugs.flatMap((slug) => {
      const path = `/posts/${slug}`;
      const active: Locale[] = [
        ...(hePostSlugs.has(slug) ? (['he'] as const) : []),
        ...(enPostSlugs.has(slug) ? (['en'] as const) : []),
      ];
      return entries(path, 0.6, { lastModified, locales: active });
    }),
  ];
}
