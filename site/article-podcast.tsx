'use client';

import Image from 'next/image';
import { useId, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import type { ArticlePodcast as ArticlePodcastEpisode } from '@/content/articles';

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}

export function ArticlePodcast({ episode }: { episode: ArticlePodcastEpisode }) {
  const [open, setOpen] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);
  const panelId = useId();
  const titleId = useId();

  const spotifyUrl = `https://open.spotify.com/episode/${episode.spotifyId}`;
  const embedSrc = `https://open.spotify.com/embed/episode/${episode.spotifyId}`;

  function toggle() {
    if (!open) trackEvent('player_open', { episode: episode.episode });
    setOpen(!open);
  }

  return (
    <aside className="article-podcast" lang="he" dir="rtl" aria-labelledby={titleId}>
      <div className="article-podcast__row">
        {coverFailed ? (
          <span className="article-podcast__cover article-podcast__cover--icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
          </span>
        ) : (
          <Image
            className="article-podcast__cover"
            src={episode.cover}
            alt=""
            width={56}
            height={56}
            sizes="56px"
            loading="lazy"
            onError={() => setCoverFailed(true)}
          />
        )}
        <div className="article-podcast__text">
          <p className="article-podcast__meta">
            שיחה על המאמר · פרק <bdi dir="ltr">{String(episode.episode).padStart(2, '0')}</bdi>
            {' · '}
            <bdi dir="ltr">{formatDuration(episode.seconds)}</bdi>
          </p>
          <strong id={titleId} className="article-podcast__title">
            {episode.title}
          </strong>
        </div>
        <div className="article-podcast__actions">
          <button
            type="button"
            className="article-podcast__toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggle}
          >
            {open ? 'סגירת הנגן' : 'פתיחת הנגן'}
          </button>
          <a
            className="article-podcast__spotify"
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('spotify_outbound', { episode: episode.episode })}
          >
            האזנה בספוטיפיי
          </a>
        </div>
      </div>
      <div id={panelId} className="article-podcast__panel" hidden={!open}>
        {open && (
          <>
            <p className="article-podcast__disclosure">
              השיחה וקולות המגישים נוצרו בעזרת בינה מלאכותית ב־NotebookLM על בסיס המאמר.
            </p>
            <iframe
              src={embedSrc}
              title={`שיחה על המאמר · ${episode.title}`}
              width="100%"
              height="152"
              loading="lazy"
              style={{ display: 'block', width: '100%', border: 0, borderRadius: 12 }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </>
        )}
      </div>
    </aside>
  );
}
