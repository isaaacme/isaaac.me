import type { Metadata } from 'next';
import { getArticles } from '@/content/articles';
import { getCopy } from '@/content/copy';
import { absoluteUrl, itemListJsonLd, pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
import { ArticlesIndex } from '@/site/articles-index';

const copy = getCopy('en');

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/posts',
  title: copy.articles.meta.title,
  description: copy.articles.meta.description,
  ogTitle: copy.articles.meta.ogTitle,
  ogDescription: copy.articles.meta.ogDescription,
  imageAlt: copy.articles.meta.imageAlt,
  image: '/og/posts-en.png',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'en',
          path: '/posts',
          type: 'CollectionPage',
          name: copy.articles.meta.title,
          description: copy.articles.meta.description,
          mainEntity: itemListJsonLd(
            getArticles('en').map((a) => ({ name: a.title, url: absoluteUrl('en', `/posts/${a.slug}`) })),
          ),
        })}
      />
      <ArticlesIndex locale="en" copy={copy} />
    </>
  );
}
