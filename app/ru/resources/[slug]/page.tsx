import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { archiveArticleUrl, getArchiveArticle, getArchiveArticles } from '@/content/archive';
import { ARCHIVE_RESTORED_DATE, archiveArticleMetadata } from '@/lib/archive-seo';
import { siteUrl } from '@/lib/seo';
import { ArchiveArticlePage } from '@/site/archive-article-page';

const locale = 'ru';

export function generateStaticParams() {
  return getArchiveArticles(locale).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArchiveArticle(locale, slug);
  return article ? archiveArticleMetadata(article) : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArchiveArticle(locale, slug);
  if (!article) notFound();
  const pageUrl = archiveArticleUrl(article);
  const author = {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Isaac Feldman',
    url: `${siteUrl}/en`,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            '@id': `${pageUrl}#article`,
            headline: article.title,
            description: article.description,
            image: `${siteUrl}/og/posts-${article.sourceSlug}-${locale}.png`,
            inLanguage: locale,
            ...(article.date ? { datePublished: article.date } : {}),
            dateModified: ARCHIVE_RESTORED_DATE,
            author,
            publisher: author,
            url: pageUrl,
            mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
          }),
        }}
      />
      <ArchiveArticlePage article={article} />
    </>
  );
}
