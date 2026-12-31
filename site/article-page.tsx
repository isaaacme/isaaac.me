import { getArticle, getArticlePodcast, getArticleVideo } from '@/content/articles';
import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import { extraLanguageAlternates } from '@/lib/seo';
import { ArticleCta } from '@/site/article-cta';
import { ArticleFaq } from '@/site/article-faq';
import { ArticleHtml } from '@/site/article-html';
import { ArticlePodcast } from '@/site/article-podcast';
import { ArticleSubscribe } from '@/site/article-subscribe';
import { ArticleVideo } from '@/site/article-video';
import { Breadcrumbs } from '@/site/breadcrumbs';

export function ArticlePage({
  locale,
  copy,
  slug,
}: {
  locale: Locale;
  copy: Copy;
  slug: string;
}) {
  const article = getArticle(slug, locale);
  if (!article) return null;
  const episode = locale === 'he' ? getArticlePodcast(slug) : undefined;
  const video = locale === 'he' ? getArticleVideo(slug) : undefined;
  const spanishUrl = extraLanguageAlternates(`/posts/${slug}`).es;

  return (
    <>
      <section className="site-screen site-screen--dark page-hero page-hero--short page-hero--article">
        <Breadcrumbs
          locale={locale}
          currentPath={`/posts/${slug}`}
          items={[
            { label: copy.chrome.nav.resources, path: '/posts' },
            { label: article.title },
          ]}
        />
        <p className="page-hero__eyebrow">
          {article.kind}
          {article.date ? ` · ${article.date}` : ''}
        </p>
        <h1 className="page-hero__title page-hero__title--article">{article.title}</h1>
        {article.description && <p className="page-hero__lead">{article.description}</p>}
        {spanishUrl && (
          <p className="page-hero__alt-lang">
            <a href={spanishUrl} hrefLang="es" lang="es">Leer en español</a>
          </p>
        )}
      </section>

      <section className="site-screen site-screen--white prose-section">
        <article className="prose">
          {video && <ArticleVideo video={video} />}
          {episode && article.parts ? (
            <>
              <ArticleHtml html={article.parts.before} />
              <ArticlePodcast key={slug} episode={episode} />
              <ArticleHtml html={article.parts.after} />
            </>
          ) : (
            <ArticleHtml html={article.html} />
          )}
        </article>
        <ArticleFaq locale={locale} slug={slug} faq={article.faq} />
      </section>

      <ArticleCta locale={locale} copy={copy} slug={slug} />
      <ArticleSubscribe locale={locale} copy={copy.extra.subscribe} slug={slug} />
    </>
  );
}
