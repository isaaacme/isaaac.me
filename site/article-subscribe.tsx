'use client';

import { useEffect, useId, useState, type SyntheticEvent } from 'react';
import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { trackEvent } from '@/lib/analytics';
import { localePath, type Locale } from '@/lib/locale';

type Status = 'idle' | 'sending' | 'success' | 'error';

const STORAGE_KEY = 'isaaac-subscribe';
const DISMISS_DAYS = 14;
const TRIGGER_PROGRESS = 0.5;

// 'subscribed' never shows again; a dismissal snoozes for DISMISS_DAYS.
function isSuppressed() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (!value) return false;
    if (value === 'subscribed') return true;
    const dismissedAt = Number(value.replace('dismissed:', ''));
    return Date.now() - dismissedAt < DISMISS_DAYS * 86_400_000;
  } catch {
    return false;
  }
}

function remember(value: string) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Best-effort only.
  }
}

/**
 * Non-modal signup card that slides in once the reader is halfway through the
 * article. It never steals focus and waits for the cookie notice to clear.
 */
export function ArticleSubscribe({
  locale,
  copy,
  slug,
}: {
  locale: Locale;
  copy: Copy['extra']['subscribe'];
  slug: string;
}) {
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const titleId = useId();
  const honeypotId = useId();

  useEffect(() => {
    if (isSuppressed()) return;
    const article = document.querySelector<HTMLElement>('.prose');
    if (!article) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const rect = article.getBoundingClientRect();
      const read = (window.innerHeight - rect.top) / rect.height;
      if (read < TRIGGER_PROGRESS || document.querySelector('.cookie-notice')) return;
      setVisible(true);
      trackEvent('subscribe_prompt_shown', { locale, slug });
      stop();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    const stop = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return stop;
  }, [locale, slug]);

  const dismiss = () => {
    if (status !== 'success') remember(`dismissed:${Date.now()}`);
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.get('email'),
          website: data.get('website'),
          locale,
          page: slug,
        }),
      });
      if (!response.ok) {
        setStatus('error');
        setError(response.status === 422 ? copy.emailInvalid : copy.error);
        return;
      }
      remember('subscribed');
      trackEvent('sign_up', { method: 'blog_updates', locale, slug });
      setStatus('success');
    } catch {
      setStatus('error');
      setError(copy.error);
    }
  }

  if (!visible) return null;

  return (
    <dialog open className="subscribe-pop" aria-labelledby={titleId}>
      <button type="button" className="subscribe-pop__close" onClick={dismiss} aria-label={copy.close}>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      {status === 'success' ? (
        <output className="subscribe-pop__success">
          <p className="subscribe-pop__title" id={titleId}>{copy.successTitle}</p>
          <p className="subscribe-pop__body">{copy.successBody}</p>
        </output>
      ) : (
        <>
          <p className="subscribe-pop__eyebrow">{copy.eyebrow}</p>
          <p className="subscribe-pop__title" id={titleId}>{copy.title}</p>
          <p className="subscribe-pop__body">{copy.body}</p>
          <form className="subscribe-pop__form" onSubmit={handleSubmit} aria-label={copy.label}>
            <label className="subscribe-pop__field">
              <span className="subscribe-pop__label">{copy.email}</span>
              <input
                name="email"
                type="email"
                dir="ltr"
                autoComplete="email"
                enterKeyHint="send"
                placeholder={copy.placeholder}
                required
              />
            </label>
            <label className="subscribe-pop__hp" htmlFor={honeypotId} aria-hidden="true">Website</label>
            <input id={honeypotId} className="subscribe-pop__hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="subscribe-pop__submit" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? copy.sending : copy.submit}
            </button>
          </form>
          <p className="subscribe-pop__status" role={status === 'error' ? 'alert' : undefined}>{error}</p>
          <p className="subscribe-pop__privacy">
            {copy.privacyNote}
            <Link href={localePath(locale, '/privacy')}>{copy.privacyLink}</Link>
          </p>
        </>
      )}
    </dialog>
  );
}
