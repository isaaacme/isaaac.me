import type { NextConfig } from 'next';
import { EN_ONLY_POSTS } from './lib/locale';

// Legacy URL map for the isaaac-ai → rebuild migration.
// Old locales: he (root), en (/en), ru, fr, es. The rebuild keeps he + en as
// the main locales, plus a selective ru/es article archive. Legacy ru/fr/es/he_il
// URLs still land on the Hebrew (x-default) equivalents unless they are live archive routes.
const SOURCE_LOCALES = ['', '/en', '/ru', '/fr', '/es', '/he_il'] as const;

// Live restored archive articles. Exact matches must be excluded from legacy
// redirects; every other legacy localized URL keeps the old migration behavior.
const LIVE_ARCHIVE_RESOURCES: Partial<Record<(typeof SOURCE_LOCALES)[number], string[]>> = {
  '/ru': [
    'pi-coding-agent-ai-agent-harness-local-models',
    'your-thoughts-are-the-best-ui-he',
    'vibe-coding-visual-website-builders',
    'technical-seo-checklist',
    'pi-ollama-local-llm-m1-pro-real-test',
    'technical-seo-guide-he',
    'how-to-choose-a-website-vendor-2026',
  ],
  '/es': [
    'pi-coding-agent-ai-agent-harness-local-models',
    'ai-design-field-guide',
    'vibe-coding-visual-website-builders',
  ],
};

function archiveResourceCatchallSource(loc: string): string {
  const exclusions = (LIVE_ARCHIVE_RESOURCES[loc as keyof typeof LIVE_ARCHIVE_RESOURCES] ?? [])
    .map((slug) => `(?!${slug}$)`)
    .join('');
  return `${loc}/resources/:path(${exclusions}(?!.*\\.).+)`;
}

function archiveLocaleCatchallSource(loc: string): string {
  const livePaths = [
    'resources',
    ...(LIVE_ARCHIVE_RESOURCES[loc as keyof typeof LIVE_ARCHIVE_RESOURCES] ?? []).map((slug) => `resources/${slug}`),
  ];
  const exclusions = livePaths.map((path) => `(?!${path}/?$)`).join('');
  return `${loc}/:path(${exclusions}.+)`;
}

const targetPrefix = (source: string) => (source === '/en' ? '/en' : '');

// Articles renamed during the port (old slug → new slug).
const RENAMED_POSTS: Record<string, string> = {
  'pi-coding-agent': 'pi-coding-agent-ai-agent-harness-local-models',
  // Truncated legacy URLs (broken off in emails/messages) with obvious intent.
  'pi-coding-': 'pi-coding-agent-ai-agent-harness-local-models',
  'ai-design-field-': 'ai-design-field-guide',
  'technical-seo-guide-he': 'technical-seo-guide',
  '10-things-every-vibe-coder-should-know-he': '10-things-every-vibe-coder-should-know',
  'vibe-coding-open-source-resource-guide-he': 'vibe-coding-open-source-resource-guide',
  'your-thoughts-are-the-best-ui-he': 'your-thoughts-are-the-best-ui',
};

// EN_ONLY_POSTS: Hebrew/other-locale URLs must land on /en.

const postRedirects = SOURCE_LOCALES.flatMap((loc) => {
  const t = targetPrefix(loc);
  return [
    // Renamed slugs must precede the extensionless /resources article catch-all.
    ...Object.entries(RENAMED_POSTS)
      .filter(([oldSlug]) => !(LIVE_ARCHIVE_RESOURCES[loc] ?? []).includes(oldSlug))
      .map(([oldSlug, newSlug]) => ({
        source: `${loc}/resources/${oldSlug}`,
        destination: `${t}/posts/${newSlug}`,
        permanent: true,
      })),
    ...EN_ONLY_POSTS.filter(() => loc !== '/en').flatMap((slug) => [
      { source: `${loc}/resources/${slug}`, destination: `/en/posts/${slug}`, permanent: true },
      { source: `${loc}/posts/${slug}`, destination: `/en/posts/${slug}`, permanent: true },
    ]),
    // Old slugs arriving on the new /posts prefix (links minted between the
    // /resources → /posts move and the slug renames).
    ...Object.entries(RENAMED_POSTS).map(([oldSlug, newSlug]) => ({
      source: `${loc}/posts/${oldSlug}`,
      destination: `${t}/posts/${newSlug}`,
      permanent: true,
    })),
    // /ru/resources and /es/resources are live archive indexes; their restored
    // article URLs are excluded from the legacy resource catch-all below.
    ...((loc === '/ru' || loc === '/es')
      ? []
      : [{ source: `${loc}/resources`, destination: `${t}/posts`, permanent: true }]),
    {
      source: archiveResourceCatchallSource(loc),
      destination: `${t}/posts/:path*`,
      permanent: true,
    },
    { source: `${loc}/ai/resources`, destination: `${t}/posts`, permanent: true },
  ];
});

// [old path, new path] — new path is Hebrew-rooted; /en sources keep /en.
const PAGE_MAP: [string, string][] = [
  ['/home', '/'],
  ['/white-label', '/contact'],
  ['/work', '/#work'],
  ['/ai/work', '/#work'],
  ['/design/work', '/#work'],
  ['/about', '/'],
  ['/bio', '/'],
  ['/links', '/'],
  ['/ai', '/'],
  ['/ai/services', '/services/ai-training'],
  ['/ai/workshops', '/services/ai-training'],
  ['/design', '/'],
  ['/design/services', '/'],
  ['/ai-app-launch', '/contact'],
  ['/lets-talk', '/contact'],
  ['/schedule', '/contact'],
  ['/locations', '/'],
  ['/locations/:path((?!netanya$).+)', '/'],
  ['/feed', '/posts'],
  ['/comments/feed', '/posts'],
  ['/sample-page/feed', '/posts'],
  ['/sample-page', '/'],
  ['/tag/:path*', '/posts'],
  ['/category/:path*', '/posts'],
  ['/author/:path*', '/'],
  // Safety nets for any legacy subpath not enumerated above.
  ['/ai/:path*', '/'],
  ['/design/:path*', '/'],
];

const pageRedirectLocales = ['/en', '/ru', '/fr', '/es', '/he_il', ''] as const;
const pageRedirects = pageRedirectLocales.flatMap((loc) => {
  const t = targetPrefix(loc);
  return PAGE_MAP.map(([src, dst]) => ({
    source: `${loc}${src}`,
    destination: `${t}${dst}`,
    permanent: true,
  }));
});

// Static assets are locale-agnostic; crawlers still fetch them under /en.
const assetRedirects = ['images', 'fonts', 'og', 'downloads'].map((dir) => ({
  source: `/en/${dir}/:path*`,
  destination: `/${dir}/:path*`,
  permanent: true,
}));

const feedCatchAllRedirects = [
  { source: '/en/posts/:path*/feed', destination: '/en/posts', permanent: true },
  { source: '/posts/:path*/feed', destination: '/posts', permanent: true },
];

// /articles → /posts rename from the previous iteration (harmless: the old
// site never used /articles, but keeps any links minted since the rename safe).
const articlesRedirects = ['', '/en'].flatMap((loc) => [
  { source: `${loc}/articles`, destination: `${loc}/posts`, permanent: true },
  { source: `${loc}/articles/:path*`, destination: `${loc}/posts/:path*`, permanent: true },
]);

// Old /blog/ posts were dropped in the rebuild; land on the posts index.
// Hebrew posts with a direct successor go there instead.
const blogRedirects = SOURCE_LOCALES.flatMap((loc) => {
  const t = targetPrefix(loc);
  return [
    ...(loc === '' || loc === '/he_il'
      ? [{ source: `${loc}/blog/specification-explained-he`, destination: '/posts/what-is-a-website-specification', permanent: true }]
      : []),
    ...(loc === '/en'
      ? [{ source: `${loc}/blog/specification-explained-en`, destination: '/en/posts/what-is-a-website-specification', permanent: true }]
      : []),
    { source: `${loc}/blog`, destination: `${t}/posts`, permanent: true },
    { source: `${loc}/blog/:path*`, destination: `${t}/posts`, permanent: true },
  ];
});

// Pre-rebuild project URL formats.
const projectRedirects = SOURCE_LOCALES.flatMap((loc) => {
  const t = targetPrefix(loc);
  return [
    { source: `${loc}/project/:path*`, destination: `${t}/projects/:path*`, permanent: true },
    { source: `${loc}/myprojects/:path*`, destination: `${t}/projects/:path*`, permanent: true },
    // paz-interactive was dropped in the rebuild.
    { source: `${loc}/projects/paz-interactive`, destination: `${t}/projects`, permanent: true },
  ];
});

// Retired sections with no direct equivalent.
const miscRedirects = SOURCE_LOCALES.flatMap((loc) => {
  const t = targetPrefix(loc);
  return [
    { source: `${loc}/education/ai-field-guide`, destination: `${t}/posts/ai-design-field-guide`, permanent: true },
    { source: `${loc}/education/:path*`, destination: `${t}/posts`, permanent: true },
    { source: `${loc}/education`, destination: `${t}/posts`, permanent: true },
    { source: `${loc}/local-model`, destination: `${t}/posts`, permanent: true },
  ];
});

// Dead locale prefixes (he/ru/fr/es) on URLs that otherwise exist today:
// strip the prefix and let the canonical URL answer. Must run LAST — the
// specific legacy rules above win first.
const DEAD_LOCALES = ['/he', '/ru', '/fr', '/es', '/he_il'];
const localeStripRedirects = DEAD_LOCALES.flatMap((loc) => [
  // /ru and /es are live archive homes; other old locale homes still strip to /.
  ...((loc === '/ru' || loc === '/es') ? [] : [{ source: loc, destination: '/', permanent: true }]),
  // Live archive indexes/articles under /ru and /es are excluded; everything
  // else under dead prefixes still strips to the canonical Hebrew path.
  ...((loc === '/ru' || loc === '/es')
    ? [{
        source: archiveLocaleCatchallSource(loc),
        destination: '/:path*',
        permanent: true,
      }]
    : [{ source: `${loc}/:path*`, destination: '/:path*', permanent: true }]),
]);

// Legacy service URLs. Non-ASCII sources are written percent-encoded because
// vinext matches the raw encoded request path (Hebrew literals never fire).
// Hebrew-rooted slugs (incl. ru/fr/es, which target the
// Hebrew site) with clear successors map to the new service pages; discontinued
// offerings land on /contact. English keeps its old behavior because no English
// service pages exist yet — do not redirect English users to Hebrew pages.
const LEGACY_SERVICE_MAP: [string, string][] = [
  ['/services/web-development', '/services/websites'],
  ['/services/web-digital-systems', '/services/websites'],
  ['/services/design', '/services/websites'],
  ['/services/ai-implementation', '/services/ai-training'],
  ['/services/ai-automation-agents', '/services/automation'],
  ['/services/automations-integrations', '/services/automation'],
  ['/services/ai-workshops-training', '/services/ai-training'],
  ['/services/ux-ui', '/services/websites'],
  ['/services/%D7%A4%D7%99%D7%AA%D7%95%D7%97-%D7%90%D7%AA%D7%A8%D7%99-%D7%90%D7%99%D7%A0%D7%98%D7%A8%D7%A0%D7%98', '/services/websites'],
  ['/services/%D7%90%D7%95%D7%98%D7%95%D7%9E%D7%A6%D7%99%D7%95%D7%AA-%D7%95%D7%90%D7%99%D7%A0%D7%98%D7%92%D7%A8%D7%A6%D7%99%D7%95%D7%AA', '/services/automation'],
  ['/services/ai-mentoring', '/services/ai-training'],
  ['/services/seo', '/posts/technical-seo-guide'],
  ['/services/technical-seo', '/posts/technical-seo-guide'],
];

const serviceRedirects = SOURCE_LOCALES.flatMap((loc) => {
  if (loc === '/en') {
    return [
      { source: '/en/services', destination: '/en#needs', permanent: true },
      ...LEGACY_SERVICE_MAP.map(([src, dst]) => ({
        source: `/en${src}`,
        destination: dst === '/contact' ? '/en/contact' : `/en${dst}`,
        permanent: true,
      })),
    ];
  }
  const t = targetPrefix(loc);
  return [
    { source: `${loc}/service/:path*`, destination: `${t}/services/:path*`, permanent: true },
    { source: `${loc}/services`, destination: `${t}/#needs`, permanent: true },
    ...LEGACY_SERVICE_MAP.map(([src, dst]) => ({
      source: `${loc}${src}`,
      destination: `${t}${dst}`,
      permanent: true,
    })),
  ];
});

// Thin experimental pages retired with the rebuild — 410 via rewrite to /gone.
const GONE_SEGMENTS = ['/greenhouse', '/adventure', '/adventures'];

const nextConfig: NextConfig = {
  output: 'standalone',
  // Keep indexable metadata in the initial HTML head for crawlers and cached pages.
  htmlLimitedBots: /.*/,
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
      {
        // Security headers on routed responses. CSP is report-only while the
        // policy is being validated — see security rollout notes in AGENTS.md.
        // vinext serves immutable /_next/static assets before config headers.
        // 'unsafe-inline' in script-src reflects reality: vinext emits inline
        // RSC/bootstrap scripts and Cloudflare injects inline challenge scripts
        // at the edge, and vinext has no nonce support yet. Tightening
        // script-src requires upstream nonce/hash support.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Content-Security-Policy-Report-Only',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.cloudflareinsights.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com",
              "font-src 'self' data:",
              "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://cloudflareinsights.com https://static.cloudflareinsights.com",
              "frame-src https://open.spotify.com https://www.youtube-nocookie.com",
              "object-src 'none'",
              "base-uri 'none'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              "manifest-src 'self'",
              "worker-src 'self'",
            ].join('; '),
          },
        ],
      },
    ];
  },
  async redirects() {
    return [...postRedirects, ...serviceRedirects, ...pageRedirects, ...assetRedirects, ...feedCatchAllRedirects, ...articlesRedirects, ...blogRedirects, ...projectRedirects, ...miscRedirects, ...localeStripRedirects];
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
