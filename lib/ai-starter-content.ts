import { getArticle, getArticlePodcast, getArticleVideo } from '@/content/articles';
import { localePath, type Locale } from '@/lib/locale';
import { AI_STARTER_RESOURCE_TAGS, type ContentResource } from '@/lib/ai-starter';

export function getAiStarterResources(locale: Locale): ContentResource[] {
  const resources: ContentResource[] = [];
  for (const [slug, tags] of Object.entries(AI_STARTER_RESOURCE_TAGS)) {
    const article = getArticle(slug, locale);
    if (!article) continue;
    const parentPostId = slug;
    const postUrl = localePath(locale, `/posts/${slug}`);
    resources.push({
      id: `${slug}:post`,
      title: article.title,
      canonicalUrl: postUrl,
      status: 'published',
      format: 'post',
      locale,
      updatedAt: article.date,
      parentPostId,
      ...tags,
    });

    if (locale !== 'he') continue;
    const podcast = getArticlePodcast(slug);
    if (podcast) {
      resources.push({
        id: `${slug}:podcast`,
        title: podcast.title,
        canonicalUrl: `https://open.spotify.com/episode/${podcast.spotifyId}`,
        status: 'published',
        format: 'podcast',
        locale,
        updatedAt: article.date,
        parentPostId,
        ...tags,
      });
    }
    const video = getArticleVideo(slug);
    if (video) {
      resources.push({
        id: `${slug}:video`,
        title: video.title,
        canonicalUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
        status: 'published',
        format: 'video',
        locale,
        updatedAt: article.date,
        parentPostId,
        ...tags,
      });
    }
  }
  return resources;
}
