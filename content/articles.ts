import { marked } from 'marked';
import type { Locale } from '@/lib/locale';

export type ArticleMeta = {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  date: string;
  kind: string;
};

export type Article = ArticleMeta & { html: string };

const files = (
  import.meta as ImportMeta & {
    glob: (p: string, o: Record<string, unknown>) => Record<string, string>;
  }
).glob('./articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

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

export function renderArticleHtml(body: string): string {
  return (marked.parse(body, { async: false }) as string)
    .replace(/<pre(?=[\s>])/g, '<pre tabindex="0"')
    .replace(/<table(?=[\s>])/g, '<table tabindex="0"');
}

const articles: Article[] = Object.entries(files)
  .map(([path, raw]) => {
    const fileMatch = path.match(/([^/]+)\.(he|en)\.md$/);
    if (!fileMatch) return null;
    const { data, body } = parseFrontmatter(raw);
    return {
      slug: fileMatch[1],
      locale: fileMatch[2] as Locale,
      title: data.title ?? fileMatch[1],
      description: data.description ?? '',
      date: data.date ?? '',
      kind: data.kind ?? '',
      html: renderArticleHtml(body),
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
