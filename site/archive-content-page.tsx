import type { ArchivePage } from '@/content/archive';
import { ArticleHtml } from '@/site/article-html';

export function ArchiveContentPage({ page }: { page: ArchivePage }) {
  return (
    <>
      <section className="site-screen site-screen--dark page-hero page-hero--short page-hero--article">
        <p className="page-hero__eyebrow">isaaac/ai · {page.locale === 'ru' ? 'Русский архив' : 'Archivo en español'}</p>
        <h1 className="page-hero__title page-hero__title--article">{page.title}</h1>
        {page.excerpt && <p className="page-hero__lead">{page.excerpt}</p>}
      </section>
      <section className="site-screen site-screen--white prose-section">
        <article className="prose">
          <ArticleHtml html={page.html} />
        </article>
      </section>
    </>
  );
}
