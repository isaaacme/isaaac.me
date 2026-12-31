import Link from 'next/link';
import {
  archiveArticleLanguages,
  archiveUi,
  type ArchiveArticle,
} from '@/content/archive';
import { siteUrl } from '@/lib/seo';
import { ArticleFaq } from '@/site/article-faq';
import { ArticleHtml } from '@/site/article-html';

const LANGUAGE_LABELS: Record<string, string> = {
  he: 'עברית',
  en: 'English',
  ru: 'Русский',
  es: 'Español',
};
const LANGUAGE_ORDER = ['he', 'en', 'ru', 'es'];

function localPath(url: string): string {
  return url.startsWith(siteUrl) ? url.slice(siteUrl.length) || '/' : url;
}

function ArchiveMedia({ article }: { article: ArchiveArticle }) {
  const ui = archiveUi[article.locale];
  if (!article.youtubeId && !article.spotifyId) return null;
  return (
    <aside className="archive-media" aria-labelledby={`archive-media-${article.slug}`}>
      <p className="archive-media__eyebrow" id={`archive-media-${article.slug}`}>{ui.mediaTitle}</p>
      <div className="archive-media__links">
        {article.youtubeId && (
          <a href={`https://www.youtube.com/watch?v=${article.youtubeId}`} target="_blank" rel="noopener noreferrer">
            {ui.video}
          </a>
        )}
        {article.spotifyId && (
          <a href={`https://open.spotify.com/episode/${article.spotifyId}`} target="_blank" rel="noopener noreferrer">
            {ui.podcast}
          </a>
        )}
      </div>
      <p className="archive-media__note">{ui.mediaNote}</p>
    </aside>
  );
}

export function ArchiveArticlePage({ article }: { article: ArchiveArticle }) {
  const ui = archiveUi[article.locale];
  const languages = archiveArticleLanguages(article);
  const links = LANGUAGE_ORDER.filter((code) => languages[code]);

  return (
    <>
      <section className="site-screen site-screen--dark page-hero page-hero--short page-hero--article">
        <Link className="project-hero__back" href={`/${article.locale}/resources`}>
          <span aria-hidden="true">←</span> {ui.back}
        </Link>
        <nav className="article-language-links" aria-label={ui.languageLabel}>
          {links.map((code, index) => (
            <span key={code}>
              {index > 0 && <span aria-hidden="true">· </span>}
              {code === article.locale ? (
                <span aria-current="page">{LANGUAGE_LABELS[code]}</span>
              ) : (
                <a hrefLang={code} href={localPath(languages[code])}>{LANGUAGE_LABELS[code]}</a>
              )}
            </span>
          ))}
        </nav>
        <p className="page-hero__eyebrow">
          {article.kind}
          {article.date ? ` · ${article.date}` : ''}
        </p>
        <h1 className="page-hero__title page-hero__title--article">{article.title}</h1>
        {article.excerpt && <p className="page-hero__lead">{article.excerpt}</p>}
      </section>

      <section className="site-screen site-screen--white prose-section">
        <article className="prose">
          <ArchiveMedia article={article} />
          <ArticleHtml html={article.html} />
        </article>
        <ArticleFaq locale={article.locale} slug={article.slug} faq={article.faq} />
      </section>
    </>
  );
}
