import type { ArticleVideo as ArticleVideoData } from '@/content/articles';

export function ArticleVideo({ video }: { video: ArticleVideoData }) {
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

  return (
    <aside className="article-video" lang="he" dir="rtl" aria-labelledby="article-video-title">
      <div className="article-video__head">
        <span className="article-video__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="5" width="20" height="14" rx="4" />
            <path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" stroke="none" />
          </svg>
        </span>
        <div className="article-video__text">
          <p className="article-video__meta">סרטון מלווה למאמר</p>
          <strong id="article-video-title" className="article-video__title">
            {video.title}
          </strong>
        </div>
        <a className="article-video__youtube" href={watchUrl} target="_blank" rel="noopener noreferrer">
          צפייה ביוטיוב
        </a>
      </div>
      <iframe
        className="article-video__frame"
        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
        title={`סרטון מלווה למאמר · ${video.title}`}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
      <p className="article-video__disclosure">
        הסרטון והקריינות נוצרו בעזרת בינה מלאכותית על בסיס המאמר.
      </p>
    </aside>
  );
}
