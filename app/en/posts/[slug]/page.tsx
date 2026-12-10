import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticle, getArticles } from '@/content/articles';
import { getCopy } from '@/content/copy';
import { absoluteUrl, pageMetadata, postOgImage } from '@/lib/seo';
import type { Locale } from '@/lib/locale';
import { ArticlePage } from '@/site/article-page';

const copy = getCopy('en');
const locale: Locale = 'en';

export function generateStaticParams() {
  return getArticles('en').map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug, locale);
  if (!article) return {};
  const other = getArticle(slug, 'he');
  return pageMetadata({
    locale,
    path: `/posts/${slug}`,
    title: article.title,
    description: article.description,
    imageAlt: `${article.title} — isaaac/ai`,
    image: postOgImage(slug, locale),
    type: 'article',
    publishedTime: article.date || undefined,
    locales: other ? undefined : [locale],
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getArticle(slug, locale)) notFound();
  const article = getArticle(slug, locale)!;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.description,
            inLanguage: 'en',
            datePublished: article.date || undefined,
            author: {
              '@type': 'Person',
              name: 'Isaac Feldman',
              url: absoluteUrl('en', '/'),
            },
            publisher: {
              '@type': 'Organization',
              name: 'isaaac/ai',
              url: absoluteUrl('en', '/'),
            },
            mainEntityOfPage: absoluteUrl('en', `/posts/${slug}`),
          }),
        }}
      />
      <ArticlePage locale={locale} copy={copy} slug={slug} />
    </>
  );
}
