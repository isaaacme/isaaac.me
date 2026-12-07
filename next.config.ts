import type { NextConfig } from 'next';
import { EN_ONLY_POSTS } from './lib/locale';

// Legacy URL map for the isaaac-ai → rebuild migration.
// Old locales: he (root), en (/en), ru, fr, es. The rebuild keeps he + en;
// ru/fr/es land on the Hebrew (x-default) equivalents.
const SOURCE_LOCALES = ['', '/en', '/ru', '/fr', '/es'] as const;

const targetPrefix = (source: string) => (source === '/en' ? '/en' : '');

// Articles renamed during the port (old slug → new slug).
const RENAMED_POSTS: Record<string, string> = {
  'technical-seo-guide-he': 'technical-seo-guide',
  '10-things-every-vibe-coder-should-know-he': '10-things-every-vibe-coder-should-know',
  'vibe-coding-open-source-resource-guide-he': 'vibe-coding-open-source-resource-guide',
  'your-thoughts-are-the-best-ui-he': 'your-thoughts-are-the-best-ui',
};

// EN_ONLY_POSTS: Hebrew/other-locale URLs must land on /en.

const postRedirects = SOURCE_LOCALES.flatMap((loc) => {
  const t = targetPrefix(loc);
  return [
    // Renamed slugs must precede the /resources/:path* catch-all.
    ...Object.entries(RENAMED_POSTS).map(([oldSlug, newSlug]) => ({
      source: `${loc}/resources/${oldSlug}`,
      destination: `${t}/posts/${newSlug}`,
      permanent: true,
    })),
    ...EN_ONLY_POSTS.filter(() => loc !== '/en').flatMap((slug) => [
      { source: `${loc}/resources/${slug}`, destination: `/en/posts/${slug}`, permanent: true },
      { source: `${loc}/posts/${slug}`, destination: `/en/posts/${slug}`, permanent: true },
    ]),
    { source: `${loc}/resources`, destination: `${t}/posts`, permanent: true },
    { source: `${loc}/resources/:path*`, destination: `${t}/posts/:path*`, permanent: true },
    { source: `${loc}/ai/resources`, destination: `${t}/posts`, permanent: true },
  ];
});

// [old path, new path] — new path is Hebrew-rooted; /en sources keep /en.
const PAGE_MAP: [string, string][] = [
  ['/work', '/#work'],
  ['/ai/work', '/#work'],
  ['/design/work', '/#work'],
  ['/about', '/'],
  ['/bio', '/'],
  ['/links', '/'],
  ['/ai', '/'],
  ['/ai/services', '/'],
  ['/design', '/'],
  ['/design/services', '/'],
  ['/ai/workshops', '/contact'],
  ['/ai-app-launch', '/contact'],
  ['/lets-talk', '/contact'],
  ['/services', '/contact'],
  ['/services/:path*', '/contact'],
  ['/locations', '/'],
  ['/locations/:path*', '/'],
  // Safety nets for any legacy subpath not enumerated above.
  ['/ai/:path*', '/'],
  ['/design/:path*', '/'],
];

const pageRedirects = SOURCE_LOCALES.flatMap((loc) => {
  const t = targetPrefix(loc);
  return PAGE_MAP.map(([src, dst]) => ({
    source: `${loc}${src}`,
    destination: `${t}${dst}`,
    permanent: true,
  }));
});

// /articles → /posts rename from the previous iteration (harmless: the old
// site never used /articles, but keeps any links minted since the rename safe).
const articlesRedirects = ['', '/en'].flatMap((loc) => [
  { source: `${loc}/articles`, destination: `${loc}/posts`, permanent: true },
  { source: `${loc}/articles/:path*`, destination: `${loc}/posts/:path*`, permanent: true },
]);

// Thin experimental pages retired with the rebuild — 410 via rewrite to /gone.
const GONE_SEGMENTS = ['/greenhouse', '/adventure', '/adventures'];

const nextConfig: NextConfig = {
  output: 'standalone',
  async headers() {
    return [
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [...postRedirects, ...pageRedirects, ...articlesRedirects];
  },
  async rewrites() {
    const gone = SOURCE_LOCALES.flatMap((loc) =>
      GONE_SEGMENTS.map((seg) => ({
        source: `${loc}${seg}/:path*`,
        destination: '/gone',
      })),
    );
    return {
      // vinext can't serve .html files from public/ (307 → clean URL → 404
      // page). Route handler + beforeFiles rewrite serves the token at the
      // exact URL Search Console requires.
      beforeFiles: [
        {
          source: '/google9c88bbf1b336b3c3.html',
          destination: '/gsc-verification',
        },
      ],
      afterFiles: gone,
    };
  },
};

export default nextConfig;
