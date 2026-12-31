import type { Metadata } from 'next';
import Link from 'next/link';
import raw from '@/content/articles/vibe-coding-visual-website-builders.es.md?raw';
import { parseFrontmatter, renderArticleHtml } from '@/content/articles';
import { ArticleHtml } from '@/site/article-html';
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
      ru: `${siteUrl}/ru/resources/vibe-coding-visual-website-builders`,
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
        <Link className="project-hero__back" href="/es/resources">
          <span aria-hidden="true">←</span> Todos los artículos
        </Link>
        <nav className="article-language-links" aria-label="Versiones en otros idiomas">
          <Link hrefLang="ru" href="/ru/resources/vibe-coding-visual-website-builders">Читать по-русски</Link>
          <span aria-hidden="true">·</span>
          <Link hrefLang="en" href="/en/posts/vibe-coding-visual-website-builders">Read in English</Link>
          <span aria-hidden="true">·</span>
          <Link hrefLang="he" href="/posts/vibe-coding-visual-website-builders">קראו בעברית</Link>
        </nav>
        <p className="page-hero__eyebrow">
          {data.kind}
          {data.date ? ` · ${data.date}` : ''}
        </p>
        <h1 className="page-hero__title page-hero__title--article">{data.title}</h1>
        {data.description && <p className="page-hero__lead">{data.description}</p>}
      </section>
      <section className="site-screen site-screen--white prose-section">
        <article className="prose">
          <aside className="archive-media" aria-labelledby="article-media-es">
            <p className="archive-media__eyebrow" id="article-media-es">Materiales del artículo</p>
            <div className="archive-media__links">
              <a href="https://www.youtube.com/watch?v=P1VOgF36Q80" target="_blank" rel="noopener noreferrer">
                Vídeo del artículo (en hebreo, creado con IA)
              </a>
              <a href="https://open.spotify.com/episode/7qZDcUUejfE2VoZJ4Qd8VZ" target="_blank" rel="noopener noreferrer">
                Pódcast del artículo (en hebreo)
              </a>
            </div>
            <p className="archive-media__note">
              El audio y el vídeo son materiales complementarios en hebreo; el texto de este artículo está en español.
            </p>
          </aside>
          <ArticleHtml html={html} />
        </article>
      </section>
    </>
  );
}
