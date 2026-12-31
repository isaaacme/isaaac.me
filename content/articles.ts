import { marked } from 'marked';
import type { Locale } from '@/lib/locale';
import podcastManifest from './article-podcasts.json';

export type ArticleMeta = {
  slug: string;
  locale: Locale;
  title: string;
  /** Optional <title> override when the display title is too short or generic for search. */
  seoTitle?: string;
  description: string;
  /** Optional meta description override when `description` is too long for a snippet. */
  seoDescription?: string;
  date: string;
  kind: string;
};

export type ArticleFaqEntry = { q: string; a: string };

export type ArticleFaq = {
  title?: string;
  /** Emit FAQPage JSON-LD matching the rendered entries. On unless set false. */
  jsonLd: boolean;
  items: ArticleFaqEntry[];
};

export type Article = ArticleMeta & {
  html: string;
  parts?: { before: string; after: string };
  faq?: ArticleFaq;
};

export type ArticlePodcast = {
  episode: number;
  title: string;
  spotifyId: string;
  seconds: number;
  cover: string;
};

export type ArticleVideo = {
  youtubeId: string;
  title: string;
};

type PodcastMapping = ArticlePodcast & { beforeHeading: string; youtubeId?: string };

const EXPECTED_SHOW_ID = '0E93bjkJtQtxn0m25StYa9';
const SPOTIFY_ID_PATTERN = /^[A-Za-z0-9]{22}$/;
const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

const podcastMappings = new Map<string, PodcastMapping>();
if (podcastManifest.showId === EXPECTED_SHOW_ID) {
  const seenIds = new Set<string>();
  for (const entry of podcastManifest.episodes) {
    const id = entry.spotifyId;
    if (
      entry.status !== 'published' ||
      typeof id !== 'string' ||
      !SPOTIFY_ID_PATTERN.test(id) ||
      typeof entry.seconds !== 'number' ||
      seenIds.has(id) ||
      podcastMappings.has(entry.slug)
    ) {
      continue;
    }
    seenIds.add(id);
    podcastMappings.set(entry.slug, {
      episode: entry.episode,
      title: entry.title,
      spotifyId: id,
      seconds: entry.seconds,
      cover: `/podcast/S01E${String(entry.episode).padStart(2, '0')}.webp`,
      beforeHeading: entry.beforeHeading,
      ...(typeof (entry as { youtubeId?: unknown }).youtubeId === 'string' &&
      YOUTUBE_ID_PATTERN.test((entry as { youtubeId: string }).youtubeId)
        ? { youtubeId: (entry as { youtubeId: string }).youtubeId }
        : {}),
    });
  }
}

export function getArticlePodcast(slug: string): ArticlePodcast | undefined {
  const mapping = podcastMappings.get(slug);
  if (!mapping) return undefined;
  const { beforeHeading: _beforeHeading, youtubeId: _youtubeId, ...episode } = mapping;
  return episode;
}

export function getArticleVideo(slug: string): ArticleVideo | undefined {
  const mapping = podcastMappings.get(slug);
  return mapping?.youtubeId ? { youtubeId: mapping.youtubeId, title: mapping.title } : undefined;
}

const files = (
  import.meta as ImportMeta & {
    glob: (p: string, o: Record<string, unknown>) => Record<string, string>;
  }
).glob('./articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// Optional FAQ sidecars: {slug}.{locale}.faq.json — { title?, jsonLd?, items: [{q,a}] }.
// Keeping entries in a dedicated file keeps them editable without touching code.
const faqFiles = (
  import.meta as ImportMeta & {
    glob: (p: string, o: Record<string, unknown>) => Record<string, unknown>;
  }
).glob('./articles/*.faq.json', { import: 'default', eager: true }) as Record<string, unknown>;

const faqsByKey = new Map<string, ArticleFaq>();
for (const [path, raw] of Object.entries(faqFiles)) {
  const fileMatch = path.match(/([^/]+)\.(he|en|es)\.faq\.json$/);
  if (!fileMatch || !raw || typeof raw !== 'object') continue;
  const data = raw as { title?: unknown; jsonLd?: unknown; items?: unknown };
  const items = (Array.isArray(data.items) ? data.items : [])
    .map((item): ArticleFaqEntry | null => {
      if (!item || typeof item !== 'object') return null;
      const { q, a } = item as { q?: unknown; a?: unknown };
      return typeof q === 'string' && q.trim() && typeof a === 'string' && a.trim()
        ? { q: q.trim(), a: a.trim() }
        : null;
    })
    .filter((item): item is ArticleFaqEntry => item !== null);
  if (!items.length) continue;
  faqsByKey.set(`${fileMatch[1]}.${fileMatch[2]}`, {
    title: typeof data.title === 'string' && data.title.trim() ? data.title.trim() : undefined,
    jsonLd: data.jsonLd !== false,
    items,
  });
}

export function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1).replace(/\\(.)/g, "$1");
    } else if (value.startsWith("'") && value.endsWith("'")) {
      value = value.slice(1, -1);
    }
    if (key) data[key] = value;
  }
  return { data, body: match[2] };
}

function slugifyHeading(text: string): string {
  return text
    .replace(/<[^>]+>/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0590-\u05ff]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

/** Adds stable anchor ids to article headings so sections can be linked and cited directly. */
function addHeadingIds(html: string): string {
  const used = new Set<string>();
  return html.replace(/<(h[23])>([^\n]+?)<\/\1>/g, (match, tag: string, inner: string) => {
    const base = slugifyHeading(inner);
    if (!base) return match;
    let slug = base;
    let suffix = 2;
    while (used.has(slug)) {
      slug = `${base}-${suffix}`;
      suffix += 1;
    }
    used.add(slug);
    return `<${tag} id="${slug}">${inner}</${tag}>`;
  });
}

function postProcessArticleHtml(html: string): string {
  return addHeadingIds(html)
    .replace(/<pre(?=[\s>])/g, '<pre tabindex="0"')
    .replace(/<table(?=[\s>])/g, '<table tabindex="0"');
}

export function renderArticleHtml(body: string): string {
  return postProcessArticleHtml(marked.parse(body, { async: false }) as string);
}

const PODCAST_MARKER = '<!--article-podcast-->';
const PODCAST_BAND_MIN = 0.35;
const PODCAST_BAND_MAX = 0.65;
const PODCAST_MIN_BLOCKS_PER_SIDE = 2;

type LexedToken = {
  type: string;
  depth?: number;
  text?: string;
  items?: { text?: string }[];
  header?: { text?: string }[];
  rows?: { text?: string }[][];
  tokens?: LexedToken[];
};

function countWords(text: string | undefined): number {
  const trimmed = (text ?? '').trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function tokenWords(token: LexedToken): number {
  switch (token.type) {
    case 'paragraph':
    case 'heading':
      return countWords(token.text);
    case 'list':
      return (token.items ?? []).reduce((sum, item) => sum + countWords(item.text), 0);
    case 'table':
      return [...(token.header ?? []), ...(token.rows ?? []).flat()].reduce(
        (sum, cell) => sum + countWords(cell.text),
        0,
      );
    case 'blockquote':
      return (token.tokens ?? []).reduce((sum, inner) => sum + tokenWords(inner), 0);
    default:
      return 0;
  }
}

const normalizeHeadingText = (text: string | undefined) => (text ?? '').trim().replace(/\s+/g, ' ');

const isSectionHeading = (token: LexedToken) =>
  token.type === 'heading' && (token.depth === 2 || token.depth === 3);

function findPodcastInsertionIndex(
  tokens: LexedToken[],
  beforeHeading: string,
): number | null {
  const words = tokens.map(tokenWords);
  const total = words.reduce((sum, n) => sum + n, 0);
  if (total === 0) return null;

  const wordsBefore: number[] = [0];
  const blocksBefore: number[] = [0];
  for (let i = 0; i < tokens.length; i++) {
    wordsBefore.push(wordsBefore[i] + words[i]);
    blocksBefore.push(blocksBefore[i] + (words[i] > 0 ? 1 : 0));
  }
  const totalBlocks = blocksBefore[tokens.length];

  const inBand = (i: number) => {
    const fraction = wordsBefore[i] / total;
    return fraction >= PODCAST_BAND_MIN && fraction <= PODCAST_BAND_MAX;
  };
  const isSafe = (i: number) =>
    inBand(i) &&
    blocksBefore[i] >= PODCAST_MIN_BLOCKS_PER_SIDE &&
    totalBlocks - blocksBefore[i] >= PODCAST_MIN_BLOCKS_PER_SIDE;

  const anchorIndexes = tokens
    .map((token, i) => ({ token, i }))
    .filter(
      ({ token }) => isSectionHeading(token) && normalizeHeadingText(token.text) === normalizeHeadingText(beforeHeading),
    )
    .map(({ i }) => i);

  if (anchorIndexes.length === 1 && isSafe(anchorIndexes[0])) return anchorIndexes[0];

  const closestToMiddle = (indexes: number[]): number | null => {
    let best: number | null = null;
    for (const i of indexes) {
      if (!isSafe(i)) continue;
      if (best === null || Math.abs(wordsBefore[i] / total - 0.5) < Math.abs(wordsBefore[best] / total - 0.5)) {
        best = i;
      }
    }
    return best;
  };

  const headingMatch = closestToMiddle(
    tokens.map((token, i) => (isSectionHeading(token) ? i : -1)).filter((i) => i >= 0),
  );
  if (headingMatch !== null) return headingMatch;

  const paragraphBoundaries = tokens
    .map((token, i) => ({ token, i }))
    .filter(({ token, i }) => {
      if (token.type !== 'paragraph') return false;
      const prev = tokens.slice(0, i).reverse().find((t) => t.type !== 'space');
      return prev?.type === 'paragraph';
    })
    .map(({ i }) => i);
  return closestToMiddle(paragraphBoundaries);
}

function renderArticleParts(
  body: string,
  beforeHeading: string,
): { before: string; after: string } | null {
  if (body.includes(PODCAST_MARKER)) return null;
  const tokens = marked.lexer(body) as LexedToken[];
  const insertAt = findPodcastInsertionIndex(tokens, beforeHeading);
  if (insertAt === null) return null;

  const withMarker = tokens.slice();
  withMarker.splice(insertAt, 0, marked.lexer(PODCAST_MARKER)[0] as LexedToken);
  (withMarker as { links?: unknown }).links = (tokens as { links?: unknown }).links;

  const html = postProcessArticleHtml(marked.parser(withMarker as Parameters<typeof marked.parser>[0]));
  const parts = html.split(PODCAST_MARKER);
  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) return null;
  return { before: parts[0], after: parts[1] };
}

const articles: Article[] = Object.entries(files)
  .map(([path, raw]) => {
    const fileMatch = path.match(/([^/]+)\.(he|en)\.md$/);
    if (!fileMatch) return null;
    const { data, body } = parseFrontmatter(raw);
    const locale = fileMatch[2] as Locale;
    const podcast = locale === 'he' ? podcastMappings.get(fileMatch[1]) : undefined;
    const parts = podcast ? renderArticleParts(body, podcast.beforeHeading) : null;
    return {
      slug: fileMatch[1],
      locale,
      title: data.title ?? fileMatch[1],
      ...(data.seoTitle ? { seoTitle: data.seoTitle } : {}),
      ...(data.seoDescription ? { seoDescription: data.seoDescription } : {}),
      description: data.description ?? '',
      date: data.date ?? '',
      kind: data.kind ?? '',
      html: renderArticleHtml(body),
      ...(parts ? { parts } : {}),
      ...(faqsByKey.has(`${fileMatch[1]}.${locale}`) ? { faq: faqsByKey.get(`${fileMatch[1]}.${locale}`) } : {}),
    };
  })
  .filter((a): a is Article => a !== null);

export function getArticles(locale: Locale): ArticleMeta[] {
  return articles
    .filter((a) => a.locale === locale)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string, locale: Locale): Article | undefined {
  return articles.find((a) => a.slug === slug && a.locale === locale);
}

export function getArticleSlugs(): string[] {
  return [...new Set(articles.map((a) => a.slug))];
}
