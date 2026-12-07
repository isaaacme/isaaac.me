import type { Metadata } from 'next';
import Link from 'next/link';
import { marked } from 'marked';
import raw from '@/content/articles/vibe-coding-open-source-resource-guide.es.md?raw';

const CANONICAL = '/es/resources/vibe-coding-visual-website-builders';

function parse(rawMd: string) {
  const match = rawMd.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const data: Record<string, string> = {};
  if (!match) return { data, html: '' };
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    let value = line.slice(idx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    data[line.slice(0, idx).trim()] = value;
  }
  return { data, html: marked.parse(match[2]) as string };
}

const { data, html } = parse(raw);

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: {
    canonical: CANONICAL,
    languages: {
      es: CANONICAL,
      en: '/en/posts/vibe-coding-open-source-resource-guide',
      he: '/posts/vibe-coding-open-source-resource-guide',
      'x-default': '/en/posts/vibe-coding-open-source-resource-guide',
    },
  },
};

export default function Page() {
  return (
    <>
      <section className="site-screen site-screen--dark page-hero page-hero--short">
        <Link className="project-hero__back" href="/en/posts">
          <span aria-hidden="true">←</span> All articles
        </Link>
        <p className="page-hero__eyebrow">{data.kind}</p>
        <h1 className="page-hero__title page-hero__title--article">{data.title}</h1>
        {data.description && <p className="page-hero__lead">{data.description}</p>}
      </section>
      <section className="site-screen site-screen--white prose-section">
        <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      </section>
    </>
  );
}
