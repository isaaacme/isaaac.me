'use client';

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type SyntheticEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { EDUCATION_CONFIG, formatIls, type PathId } from '@/content/education';
import { getEducationOfferCopy } from '@/content/education-offer';
import { getAnalyticsConsent, trackEvent } from '@/lib/analytics';
import { localePath, type Locale } from '@/lib/locale';

type Choice = PathId | 'unsure';
export type Placement = 'hero' | 'sample' | 'trial' | 'pricing' | 'sticky' | 'exit' | 'final' | 'overview';
type RequestDetail = { pathId: Choice; placement: Placement };

const REQUEST_EVENT = 'isaaac:edu-request';
const CONVERTED_KEY = 'isaaac_edu_requested';
const EXIT_SEEN_KEY = 'isaaac_edu_exit_seen';
const EXIT_UNTIL_KEY = 'isaaac_edu_exit_until';
const STICKY_DISMISSED_KEY = 'isaaac_edu_sticky_dismissed';

const subscribe = () => () => {};
const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false);

const store = {
  get(kind: 'session' | 'local', key: string) {
    try {
      return (kind === 'session' ? sessionStorage : localStorage).getItem(key);
    } catch {
      return null;
    }
  },
  set(kind: 'session' | 'local', key: string, value: string) {
    try {
      (kind === 'session' ? sessionStorage : localStorage).setItem(key, value);
    } catch {
      /* storage unavailable: prompts simply won't be capped */
    }
  },
};

const deviceClass = () =>
  typeof window === 'undefined' ? 'unknown' : window.matchMedia('(max-width: 760px)').matches ? 'mobile' : 'desktop';

function track(name: string, extra: Record<string, string | number | undefined> = {}) {
  trackEvent(name, {
    page: window.location.pathname,
    locale: document.documentElement.lang === 'en' ? 'en' : 'he',
    device_class: deviceClass(),
    offer_amount: EDUCATION_CONFIG.firstLessonIls,
    currency: 'ILS',
    ...extra,
  });
}

export function openEducationRequest(detail: RequestDetail) {
  window.dispatchEvent(new CustomEvent<RequestDetail>(REQUEST_EVENT, { detail }));
}

/** Any first-session CTA on the education pages; all open the one shared request dialog. */
export function EducationRequestButton({
  pathId,
  placement,
  label,
  className = 'btn btn--accent edu-cta',
}: {
  pathId: Choice;
  placement: Placement;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      data-edu-cta={placement}
      onClick={() => openEducationRequest({ pathId, placement })}
    >
      <span>{label}</span>
      <span className="edu-cta__arrow" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}

/** High-contrast offer band with the first-session button. */
export function EducationCtaBand({
  title,
  lines,
  pathId,
  placement,
  label,
}: {
  title: string;
  lines: string[];
  pathId: Choice;
  placement: Placement;
  label: string;
}) {
  return (
    <div className="edu-cta-band">
      <div className="edu-cta-band__text">
        <p className="edu-cta-band__title">{title}</p>
        {lines.map((line) => <p key={line}>{line}</p>)}
      </div>
      <EducationRequestButton pathId={pathId} placement={placement} label={label} className="btn edu-cta edu-cta--invert" />
    </div>
  );
}

/**
 * Mounted once per education page: the request dialog, the sticky rail and the
 * desktop exit offer, plus page-level analytics.
 */
export function EducationConversion({
  locale,
  pathId,
  paths,
  planHref,
}: {
  locale: Locale;
  /** null on the overview. */
  pathId: PathId | null;
  paths: { id: PathId; label: string }[];
  planHref: string;
}) {
  const t = getEducationOfferCopy(locale);
  const first = formatIls(EDUCATION_CONFIG.firstLessonIls, locale);
  const mounted = useMounted();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<Element | null>(null);
  const formStarted = useRef(false);
  const lastCtaClick = useRef(0);
  const [choice, setChoice] = useState<Choice>(pathId ?? 'unsure');
  const [placement, setPlacement] = useState<Placement>('hero');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [converted, setConverted] = useState(() => store.get('session', CONVERTED_KEY) === '1');
  const [stickyWanted, setStickyWanted] = useState(false);
  const [stickyDismissed, setStickyDismissed] = useState(() => store.get('session', STICKY_DISMISSED_KEY) === '1');
  const [exitShown, setExitShown] = useState(false);
  const topic = pathId ? paths.find((p) => p.id === pathId)?.label ?? t.overviewTopic : t.overviewTopic;

  // Page view, prior conversion state, curriculum and sample visibility events.
  useEffect(() => {
    track('education_page_view', { path_id: pathId ?? 'overview' });
    const onToggle = (event: Event) => {
      const el = event.target as HTMLDetailsElement;
      if (el.open && el.closest('.hub-lessons')) {
        track('education_curriculum_open', { path_id: pathId ?? 'overview' });
      }
    };
    document.addEventListener('toggle', onToggle, true);
    const sample = document.getElementById('sample');
    let io: IntersectionObserver | undefined;
    if (sample) {
      io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          track('education_sample_view', { path_id: pathId ?? 'overview' });
          io?.disconnect();
        }
      }, { threshold: 0.4 });
      io.observe(sample);
    }
    return () => {
      document.removeEventListener('toggle', onToggle, true);
      io?.disconnect();
    };
  }, [pathId]);

  // Open the dialog from any CTA.
  useEffect(() => {
    const onRequest = (event: Event) => {
      const detail = (event as CustomEvent<RequestDetail>).detail;
      lastCtaClick.current = Date.now();
      openerRef.current = document.activeElement;
      formStarted.current = false;
      setChoice(detail.pathId);
      setPlacement(detail.placement);
      setStatus('idle');
      setError('');
      setExitShown(false);
      track('first_lesson_cta_click', { path_id: detail.pathId, placement: detail.placement });
      dialogRef.current?.showModal();
      setDialogOpen(true);
    };
    window.addEventListener(REQUEST_EVENT, onRequest);
    return () => window.removeEventListener(REQUEST_EVENT, onRequest);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setDialogOpen(false);
      const opener = openerRef.current;
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
    const onBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener('close', onClose);
    dialog.addEventListener('click', onBackdrop);
    return () => {
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('click', onBackdrop);
    };
  }, [mounted]);

  // Sticky rail: visible once the hero CTA has scrolled away and no other CTA or the footer is on screen.
  useEffect(() => {
    if (!EDUCATION_CONFIG.stickyCtaEnabled) return;
    const watched = [
      ...document.querySelectorAll('.edu-hero__ctas, [data-edu-cta]:not([data-edu-cta="sticky"]):not([data-edu-cta="exit"]), .studio-footer'),
    ];
    const hero = document.querySelector('.edu-hero__ctas');
    if (!hero) return;
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      const pastHero = hero.getBoundingClientRect().bottom < 0;
      setStickyWanted(pastHero && onScreen.size === 0);
    });
    watched.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Desktop exit offer: only after real engagement, once per session, never on touch.
  useEffect(() => {
    const cfg = EDUCATION_CONFIG.exitOffer;
    if (!cfg.enabled) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)').matches) return;
    if (store.get('session', CONVERTED_KEY) === '1' || store.get('session', EXIT_SEEN_KEY) === '1') return;
    const until = Number(store.get('local', EXIT_UNTIL_KEY) ?? 0);
    if (until > Date.now()) return;

    const start = Date.now();
    let maxRatio = 0;
    const onScroll = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (room > 0) maxRatio = Math.max(maxRatio, window.scrollY / room);
    };
    const cleanup = () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseout', onLeave);
    };
    const onLeave = (event: MouseEvent) => {
      if (event.relatedTarget || event.clientY > 0) return;
      if (Date.now() - start < cfg.minSeconds * 1000) return;
      if (pathId && maxRatio < cfg.minScrollRatio) return;
      if (Date.now() - lastCtaClick.current < 60_000) return;
      if (document.querySelector('dialog[open]')) return;
      const active = document.activeElement;
      if (active && active.matches('input, textarea, select, [contenteditable="true"]')) return;
      if (store.get('session', CONVERTED_KEY) === '1') return cleanup();
      store.set('session', EXIT_SEEN_KEY, '1');
      if (getAnalyticsConsent() === 'granted') {
        store.set('local', EXIT_UNTIL_KEY, String(Date.now() + cfg.cooldownDays * 86_400_000));
      }
      setExitShown(true);
      track('exit_offer_shown', { path_id: pathId ?? 'overview', placement: 'exit' });
      cleanup();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseout', onLeave);
    return cleanup;
  }, [pathId]);

  useEffect(() => {
    if (!exitShown) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setExitShown(false);
      track('exit_offer_dismissed', { path_id: pathId ?? 'overview', placement: 'exit' });
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [exitShown, pathId]);

  const dismissExit = () => {
    setExitShown(false);
    track('exit_offer_dismissed', { path_id: pathId ?? 'overview', placement: 'exit' });
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (name: string) => {
      const v = data.get(name);
      return typeof v === 'string' ? v : '';
    };
    const chosenLabel = choice === 'unsure' ? t.request.unsure : paths.find((p) => p.id === choice)?.label ?? choice;
    const task = get('task').trim();
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'education',
          locale,
          name: get('name'),
          email: get('email'),
          phone: get('phone'),
          help: `${t.request.leadHelp}: ${chosenLabel}`,
          page: window.location.pathname,
          message: [`${t.request.pathLabel}: ${chosenLabel}`, `Placement: ${placement}`, task].filter(Boolean).join('\n'),
          website: get('website'),
        }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        setStatus('error');
        setError(
          body?.error === 'invalid_phone'
            ? t.request.phoneInvalid
            : response.status === 422
              ? t.request.emailInvalid
              : t.request.error,
        );
        return;
      }
      form.reset();
      store.set('session', CONVERTED_KEY, '1');
      setConverted(true);
      setStatus('success');
      trackEvent('generate_lead', { kind: 'education', locale });
      track('first_lesson_request_success', { path_id: choice, placement });
    } catch {
      setStatus('error');
      setError(t.request.error);
    }
  };

  const onFormFocus = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    track('first_lesson_form_start', { path_id: choice, placement });
  };

  const stickyVisible =
    EDUCATION_CONFIG.stickyCtaEnabled && stickyWanted && !stickyDismissed && !converted && !dialogOpen && !exitShown;
  const arrow = locale === 'he' ? '←' : '→';
  const chosen = choice === 'unsure' ? null : paths.find((p) => p.id === choice);

  if (!mounted) return null;

  return createPortal(
    <>
      <dialog ref={dialogRef} className="contact-modal edu-request" aria-labelledby="edu-request-title">
        <button type="button" className="contact-modal__close" onClick={() => dialogRef.current?.close()} aria-label={t.request.close}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 2l12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        {status === 'success' ? (
          <div className="contact-modal__success" aria-live="polite">
            <span className="contact-modal__success-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="contact-modal__title" id="edu-request-title">{t.request.successTitle}</p>
            <p className="contact-modal__sub">{t.request.successBody}</p>
            <button type="button" className="btn btn--ghost" onClick={() => dialogRef.current?.close()}>
              {t.request.close}
            </button>
          </div>
        ) : (
          <form className="contact-modal__form edu-request__form" onSubmit={handleSubmit}>
            <h2 className="contact-modal__title" id="edu-request-title">{t.request.title}</h2>
            <p className="edu-request__summary">
              {chosen ? <strong>{chosen.label} · </strong> : null}
              {t.request.format(first)}
            </p>
            {pathId ? null : (
              <label className="edu-request__field">
                <span>{t.request.pathLabel}</span>
                <select
                  name="path"
                  value={choice}
                  onChange={(e) => {
                    const next = e.target.value as Choice;
                    setChoice(next);
                    track('education_path_selected', { path_id: next, placement: 'dialog' });
                  }}
                >
                  {paths.map((p) => (
                    <option key={p.id} value={p.id}>{p.label}</option>
                  ))}
                  <option value="unsure">{t.request.unsure}</option>
                </select>
              </label>
            )}
            <label className="edu-request__field">
              <span>{t.request.name}</span>
              <input name="name" onFocus={onFormFocus} autoComplete="name" required maxLength={120} />
            </label>
            <label className="edu-request__field">
              <span>{t.request.email}</span>
              <input name="email" onFocus={onFormFocus} type="email" autoComplete="email" required maxLength={254} dir="ltr" />
            </label>
            <label className="edu-request__field">
              <span>{t.request.phone} <small>({t.request.optional})</small></span>
              <input name="phone" onFocus={onFormFocus} type="tel" autoComplete="tel" maxLength={40} dir="ltr" />
            </label>
            <label className="edu-request__field">
              <span>{t.request.task} <small>({t.request.optional})</small></span>
              <textarea name="task" onFocus={onFormFocus} rows={2} maxLength={2000} placeholder={t.request.taskPh} />
            </label>
            <label className="contact-field contact-field--hp" aria-hidden="true">
              <span>Website</span>
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <p className="edu-request__notice">
              {t.request.notice}{' '}
              <a href={localePath(locale, '/privacy')} target="_blank" rel="noopener">{t.request.privacy}</a>
            </p>
            <button className="contact-modal__submit" type="submit" disabled={status === 'sending'}>
              <span>{status === 'sending' ? t.request.sending : t.request.submit}</span>
            </button>
            <p className="contact-modal__status" role={status === 'error' ? 'alert' : undefined}>
              {error}
              {status === 'error' ? (
                <>
                  {' '}
                  <a href={localePath(locale, '/contact')}>{t.request.fallback} {arrow}</a>
                </>
              ) : null}
            </p>
          </form>
        )}
      </dialog>

      {EDUCATION_CONFIG.stickyCtaEnabled ? (
        <aside
          className="sticky-cta edu-sticky"
          data-visible={stickyVisible}
          aria-hidden={!stickyVisible}
          inert={!stickyVisible}
          aria-label={t.request.title}
        >
          <div className="sticky-cta__inner">
            <p className="sticky-cta__text">{t.sticky.text(topic, first)}</p>
            <div className="edu-sticky__actions">
              <EducationRequestButton pathId={pathId ?? 'unsure'} placement="sticky" label={t.sticky.cta} className="sticky-cta__btn" />
              <button
                type="button"
                className="edu-sticky__dismiss"
                aria-label={t.sticky.dismiss}
                onClick={() => {
                  setStickyDismissed(true);
                  store.set('session', STICKY_DISMISSED_KEY, '1');
                }}
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {exitShown ? (
        <dialog open className="edu-exit" aria-labelledby="edu-exit-title">
          <button type="button" className="contact-modal__close" onClick={dismissExit} aria-label={t.exit.dismiss}>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 2l12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <p className="edu-exit__title" id="edu-exit-title">{t.exit.heading}</p>
          <p className="edu-exit__body">{t.exit.body(first)}</p>
          <p className="edu-exit__actions">
            <button
              type="button"
              className="btn btn--accent"
              data-edu-cta="exit"
              onClick={() => {
                track('exit_offer_clicked', { path_id: pathId ?? 'overview', placement: 'exit' });
                openEducationRequest({ pathId: pathId ?? 'unsure', placement: 'exit' });
              }}
            >
              {t.exit.cta}
            </button>
            <a className="edu-exit__secondary" href={planHref} onClick={() => setExitShown(false)}>
              {t.exit.secondary}
            </a>
            <button type="button" className="edu-exit__dismiss" onClick={dismissExit}>{t.exit.dismiss}</button>
          </p>
        </dialog>
      ) : null}
    </>,
    document.body,
  );
}
