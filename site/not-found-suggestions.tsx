'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';

type LinkKey = keyof Copy['extra']['notFound']['links'];

/* Keyword → destination rules, in priority order. A visitor hitting a 404
   usually followed a truncated or outdated link, so the path itself is the
   best evidence of what they wanted. Keywords cover both languages because
   old slugs exist in both, whatever locale the visitor browses in. */
const RULES: [RegExp, LinkKey][] = [
  [/seo|קידום/i, 'seoGuide'],
  [/web|site|אתר|development|פיתוח/i, 'websites'],
  [/automat|אוטומצ/i, 'automation'],
  [/workshop|training|mentor|ai|הדרכ|סדנ/i, 'aiTraining'],
  [/netanya|נתניה/i, 'netanya'],
  [/project|work|portfolio|פרויקט/i, 'projects'],
  [/post|blog|article|resource|מדריך|פוסט|בלוג/i, 'posts'],
  [/contact|lets-talk|talk|קשר/i, 'contact'],
];

const RULE_PATHS: Record<LinkKey, string> = {
  posts: '/posts',
  projects: '/projects',
  contact: '/contact',
  home: '/',
  websites: '/services/websites',
  automation: '/services/automation',
  aiTraining: '/services/ai-training',
  seoGuide: '/posts/technical-seo-guide',
  netanya: '/locations/netanya',
};

function computeMatches(pathname: string, locale: Locale): LinkKey[] {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // Malformed percent-encoding — match on the raw path.
  }
  const keys: LinkKey[] = [];
  for (const [pattern, key] of RULES) {
    if (key === 'netanya' && locale === 'en') continue; // Hebrew-only page
    if (pattern.test(decoded) && !keys.includes(key)) keys.push(key);
    if (keys.length === 2) break;
  }
  return keys;
}

/* Memoized — useSyncExternalStore compares snapshots by reference. */
let cache: { key: string; matches: LinkKey[] } | null = null;
function getClientMatches(locale: Locale): LinkKey[] {
  const key = `${locale}:${window.location.pathname}`;
  if (!cache || cache.key !== key) {
    cache = { key, matches: computeMatches(window.location.pathname, locale) };
  }
  return cache.matches;
}

const EMPTY: LinkKey[] = [];
const subscribe = () => () => {};

export function NotFoundSuggestions({ locale, copy }: { locale: Locale; copy: Copy }) {
  const nf = copy.extra.notFound;
  const matches = useSyncExternalStore(
    subscribe,
    () => getClientMatches(locale),
    () => EMPTY,
  );

  if (matches.length === 0) return null;

  return (
    <section className="not-found__suggestions" aria-label={nf.suggestionTitle}>
      <h2 className="not-found__suggestions-title">{nf.suggestionTitle}</h2>
      <ul className="not-found__list">
        {matches.map((key) => {
          const link = nf.links[key];
          return (
            <li key={key}>
              <Link className="not-found__link not-found__link--suggested" href={localePath(locale, RULE_PATHS[key])}>
                <span className="not-found__link-label">{link.label}</span>
                <span className="not-found__link-desc">{link.desc}</span>
                <svg className="not-found__arrow" viewBox="0 0 28 12" fill="none" aria-hidden="true">
                  <path d="M0 6h26M20.5.5 26 6l-5.5 5.5" />
                </svg>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
