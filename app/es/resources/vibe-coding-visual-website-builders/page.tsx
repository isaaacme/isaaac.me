import type { Metadata } from 'next';
import Link from 'next/link';
import raw from '@/content/articles/vibe-coding-visual-website-builders.es.md?raw';
import { parseFrontmatter, renderArticleHtml } from '@/content/articles';
import { siteUrl } from '@/lib/seo';

const CANONICAL = `${siteUrl}/es/resources/vibe-coding-visual-website-builders`;

const { data, body } = parseFrontmatter(raw);
const html = renderArticleHtml(body);

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: data.title,
  description: data.description,
  inLanguage: 'es',
  datePublished: data.date || undefined,
  author: {
    '@type': 'Person',
    name: 'Isaac Feldman',
    url: 'https://isaaac.me/en',
  },
  publisher: {
    '@type': 'Organization',
    name: 'isaaac/ai',
    url: 'https://isaaac.me/',
  },
  mainEntityOfPage: CANONICAL,
};

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: {
    canonical: CANONICAL,
    languages: {
      es: CANONICAL,
      en: `${siteUrl}/en/posts/vibe-coding-visual-website-builders`,
      he: `${siteUrl}/posts/vibe-coding-visual-website-builders`,
      'x-default': `${siteUrl}/posts/vibe-coding-visual-website-builders`,
    },
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <section className="site-screen site-screen--dark page-hero page-hero--short">
        <Link className="project-hero__back" href="/en/posts">
          <span aria-hidden="true">←</span> All articles
        </Link>
        <nav className="article-language-links" aria-label="Language versions">
          <Link hrefLang="en" href="/en/posts/vibe-coding-visual-website-builders">Read in English</Link>
          <span aria-hidden="true">·</span>
          <Link hrefLang="he" href="/posts/vibe-coding-visual-website-builders">קראו בעברית</Link>
        </nav>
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
