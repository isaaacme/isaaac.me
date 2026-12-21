import Link from 'next/link';
import { getArticle, getArticlePodcast } from '@/content/articles';
import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';
import { ArticlePodcast } from '@/site/article-podcast';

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

  return (
    <>
      <section className="site-screen site-screen--dark page-hero page-hero--short">
        <Link className="project-hero__back" href={localePath(locale, '/posts')}>
          <span aria-hidden="true">{locale === 'he' ? '→' : '←'}</span> {copy.extra.articlesPage.back}
        </Link>
        <p className="page-hero__eyebrow">
          {article.kind}
          {article.date ? ` · ${article.date}` : ''}
        </p>
        <h1 className="page-hero__title page-hero__title--article">{article.title}</h1>
        {article.description && <p className="page-hero__lead">{article.description}</p>}
      </section>

      <section className="site-screen site-screen--white prose-section">
        {episode && article.parts ? (
          <article className="prose">
            <div dangerouslySetInnerHTML={{ __html: article.parts.before }} />
            <ArticlePodcast key={slug} episode={episode} />
            <div dangerouslySetInnerHTML={{ __html: article.parts.after }} />
          </article>
        ) : (
          <article className="prose" dangerouslySetInnerHTML={{ __html: article.html }} />
        )}
      </section>
    </>
  );
}
