export const locales = ['he', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'he';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'he' ? 'en' : 'he';
}

/**
 * URL path for a page in the given locale.
 * Hebrew is the default and lives at the root; English is prefixed with /en.
 */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'he') return clean;
  return clean === '/' ? '/en' : `/en${clean}`;
}

/**
 * Map a concrete pathname ("/contact" or "/en/contact") to the equivalent
 * path in the target locale.
 */
/** Posts published only in English; their Hebrew counterpart is the posts index. */
export const EN_ONLY_POSTS = ['design-clone-to-system'];
/** Posts published only in Hebrew; their English counterpart is the posts index. */
export const HE_ONLY_POSTS = [
  'what-is-a-website-specification',
  'how-to-spot-false-ai-promises',
  'off-the-shelf-or-custom-software',
  'adding-ai-to-a-business-website',
  'what-to-automate-first',
  'website-payments-israel',
];

export function localizedPathname(pathname: string, target: Locale): string {
  const fromEn = pathname === '/en' || pathname.startsWith('/en/');
  const base = fromEn ? pathname.slice(3) || '/' : pathname;
  if (target === 'he' && EN_ONLY_POSTS.some((slug) => base === `/posts/${slug}`)) return '/posts';
  if (target === 'en' && HE_ONLY_POSTS.some((slug) => base === `/posts/${slug}`)) return '/en/posts';
  return localePath(target, base);
}

export const localeMeta: Record<
  Locale,
  { lang: string; dir: 'rtl' | 'ltr'; label: string; switchLabel: string }
> = {
  he: { lang: 'he', dir: 'rtl', label: 'עברית', switchLabel: 'EN' },
  en: { lang: 'en', dir: 'ltr', label: 'English', switchLabel: 'עב' },
};
