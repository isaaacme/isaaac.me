import type { Metadata } from 'next';
import Link from 'next/link';
import raw from '@/content/articles/vibe-coding-visual-website-builders.es.md?raw';
import { parseFrontmatter, renderArticleHtml } from '@/content/articles';
import { siteUrl } from '@/lib/seo';

const CANONICAL = `${siteUrl}/es/resources/vibe-coding-visual-website-builders`;

const { data, body } = parseFrontmatter(raw);
const html = renderArticleHtml(body);

const OG_IMAGE = `${siteUrl}/og/posts-vibe-coding-visual-website-builders-es.png`;
const author = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: 'Isaac Feldman',
  url: `${siteUrl}/en`,
};
const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${CANONICAL}#article`,
  headline: data.title,
  description: data.description,
  image: OG_IMAGE,
  inLanguage: 'es',
  datePublished: data.date || undefined,
  author,
  publisher: author,
  url: CANONICAL,
  mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
};

export const metadata: Metadata = {
  title: data.seoTitle || data.title,
  description: data.description,
  openGraph: {
    title: data.title,
    description: data.description,
    url: CANONICAL,
    siteName: 'isaaac/ai',
    locale: 'es_ES',
    type: 'article',
    ...(data.date ? { publishedTime: data.date } : {}),
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${data.title} — isaaac/ai` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: data.title,
    description: data.description,
    images: [OG_IMAGE],
  },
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
