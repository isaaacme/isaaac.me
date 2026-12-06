import Link from 'next/link';
import { getArticles } from '@/content/articles';
import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';
import { Spot } from './spots';

export function ArticlesIndex({ locale, copy }: { locale: Locale; copy: Copy }) {
  const articles = getArticles(locale);
  return (
    <>
      <section className="site-screen site-screen--dark page-hero page-hero--short">
        <Spot name="notebook" className="page-hero__spot" />
        <p className="page-hero__eyebrow">{copy.articles.eyebrow}</p>
        <h1 className="page-hero__title">
          <span>{copy.articles.t1}</span>
          <span className="page-hero__title-accent">{copy.articles.t2}</span>
        </h1>
        <p className="page-hero__lead">{copy.articles.lead}</p>
      </section>

      <section className="site-screen site-screen--white prose-section" aria-label={copy.articles.listAria}>
        <ul className="article-list article-list--full">
          {articles.map((article) => (
            <li className="article-list__item" key={article.slug}>
              <Link href={localePath(locale, `/posts/${article.slug}`)}>
                <span className="article-list__kind">{article.kind}</span>
                <span className="article-list__title">{article.title}</span>
                <span className="article-list__desc">{article.description}</span>
                <span className="article-list__date">{article.date}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
