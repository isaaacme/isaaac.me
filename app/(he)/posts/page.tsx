import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { ArticlesIndex } from '@/site/articles-index';

const copy = getCopy('he');

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/posts',
  title: copy.articles.meta.title,
  description: copy.articles.meta.description,
  ogTitle: copy.articles.meta.ogTitle,
  ogDescription: copy.articles.meta.ogDescription,
  imageAlt: copy.articles.meta.imageAlt,
  image: '/og/posts-he.png',
});

export default function Page() {
  return <ArticlesIndex locale="he" copy={copy} />;
}
