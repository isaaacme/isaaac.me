'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';
import { trackEvent } from '@/lib/analytics';

type Status = 'idle' | 'sending' | 'success' | 'error';

const DRAFT_KEY = 'isaaac-contact-draft';
const DRAFT_FIELDS = ['name', 'email', 'phone', 'message'] as const;

const field = (data: FormData, name: string) => {
  const v = data.get(name);
  return typeof v === 'string' ? v : '';
};

export function ContactForm({
  locale,
  copy,
  source = 'contact',
  page,
  variant = 'default',
}: {
  locale: Locale;
  copy: Copy;
  source?: string;
  page?: string;
  variant?: 'default' | 'sentence';
}) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const lastHelpRef = useRef('');
  const formRef = useRef<HTMLFormElement>(null);
  const f = copy.extra.form;

  // Restore an unfinished draft once on mount. Inputs stay uncontrolled,
  // so values are written directly — no hydration mismatch.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Record<string, string>;
      for (const key of DRAFT_FIELDS) {
        const el = form.elements.namedItem(key);
        if ((el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) && parsed[key]) {
          el.value = parsed[key];
        }
      }
      const helpEl = form.elements.namedItem('help');
      if (parsed.help && helpEl instanceof HTMLSelectElement) {
        helpEl.value = parsed.help;
      } else if (parsed.help) {
        for (const radio of form.querySelectorAll<HTMLInputElement>('input[name="help"]')) {
          if (radio.value === parsed.help) {
            radio.checked = true;
            lastHelpRef.current = parsed.help;
          }
        }
      }
    } catch {
      // Storage unavailable or corrupt — the form works fine without it.
    }
  }, []);

  // Reads everything from the DOM (radios included), so it never depends
  // on React state timing. Chip clicks call it after the checked state settles.
  const saveDraft = () => {
    const form = formRef.current;
    if (!form) return;
    try {
      const data = new FormData(form);
      const draft: Record<string, string> = {};
      let empty = true;
      for (const key of DRAFT_FIELDS) {
        draft[key] = field(data, key);
        if (draft[key].trim()) empty = false;
      }
      draft.help = field(data, 'help');
      if (draft.help) empty = false;
      if (empty) sessionStorage.removeItem(DRAFT_KEY);
      else sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Best-effort only.
    }
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus('sending');
    setError('');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: source,
          locale,
          name: field(data, 'name'),
          email: field(data, 'email'),
          phone: field(data, 'phone'),
          help: field(data, 'help'),
          message: field(data, 'message'),
          website: field(data, 'website'),
          page,
        }),
      });

      if (!response.ok) {
        let code = '';
        try {
          code = ((await response.json()) as { error?: string })?.error ?? '';
        } catch {
          // Non-JSON error response — fall through to the generic message.
        }
        setStatus('error');
        setError(
          code === 'invalid_phone'
            ? f.phoneInvalid
            : response.status === 422
              ? f.emailInvalid
              : f.error,
        );
        return;
      }

      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Best-effort only.
      }
      form.reset();
      lastHelpRef.current = '';
      trackEvent('generate_lead', { kind: source, locale });
      setStatus('success');
    } catch {
      setStatus('error');
      setError(f.error);
    }
  };

  if (status === 'success') {
    return (
      <output className="contact-form__success">
        <p className="contact-form__success-title">{f.successTitle}</p>
        <p>{f.successBody}</p>
      </output>
    );
  }

  const blank = (width: number) => ({ size: Math.max(4, width) });

  return (
    <form
      ref={formRef}
      className={`contact-form${variant === 'sentence' ? ' contact-form--sentence' : ''}`}
      onSubmit={handleSubmit}
      onChange={() => saveDraft()}
      aria-label={copy.contact.formAria}
    >
      {variant === 'sentence' ? (
        <p className="sentence-form">
          {f.sentence.s1}{' '}
          <input
            name="name"
            className="sentence-blank"
            aria-label={f.name}
            autoComplete="name"
            enterKeyHint="next"
            placeholder={f.sentence.namePh}
            required
            {...blank(f.sentence.namePh.length)}
          />{' '}
          {f.sentence.s2}{' '}
          <select
            name="help"
            className="sentence-blank sentence-blank--select"
            aria-label={f.help}
            required
            defaultValue=""
          >
            <option value="" disabled>
              {f.sentence.helpPick}
            </option>
            {f.helpOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {f.sentence.s3}{' '}
          <textarea
            name="message"
            className="sentence-blank sentence-blank--block"
            aria-label={f.message}
            rows={1}
            required
            placeholder={f.sentence.messagePh}
          />{' '}
          {f.sentence.s4}{' '}
          <input
            name="phone"
            type="tel"
            className="sentence-blank"
            aria-label={`${f.phone} (${f.optional})`}
            autoComplete="tel"
            enterKeyHint="next"
            placeholder={f.sentence.phonePh}
            {...blank(f.sentence.phonePh.length)}
          />{' '}
          {f.sentence.s5}{' '}
          <input
            name="email"
            type="email"
            className="sentence-blank"
            aria-label={f.email}
            autoComplete="email"
            enterKeyHint="go"
            placeholder={f.sentence.emailPh}
            required
            {...blank(f.sentence.emailPh.length)}
          />
          {f.sentence.s6}
        </p>
      ) : (
        <>
          <fieldset className="contact-form__topics">
            <legend>{f.help}</legend>
            <div className="contact-form__chips">
              {f.helpOptions.map((option) => (
                <label className="contact-chip" key={option}>
                  <input
                    type="radio"
                    name="help"
                    value={option}
                    onClick={(event) => {
                      if (lastHelpRef.current === option) {
                        event.currentTarget.checked = false;
                        lastHelpRef.current = '';
                      } else {
                        lastHelpRef.current = option;
                      }
                      saveDraft();
                    }}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="contact-form__grid">
            <div className="contact-form__details">
              <label className="contact-field">
                <span>{f.name}</span>
                <input name="name" autoComplete="name" enterKeyHint="next" required />
              </label>

              <label className="contact-field">
                <span>{f.email}</span>
                <input name="email" type="email" autoComplete="email" enterKeyHint="next" required />
              </label>

              <label className="contact-field">
                <span>
                  {f.phone} <em className="contact-field__optional">({f.optional})</em>
                </span>
                <input name="phone" type="tel" autoComplete="tel" enterKeyHint="next" />
              </label>
            </div>

            <label className="contact-field contact-field--message">
              <span>{f.message}</span>
              <textarea name="message" rows={6} required placeholder={f.messagePlaceholder} />
            </label>
          </div>
        </>
      )}

      <label className="contact-field contact-field--hp" aria-hidden="true">
        <span>Website</span>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="contact-form__footer">
        <p className="contact-form__privacy">
          {f.privacyNote}
          <Link href={localePath(locale, '/privacy')}>{f.privacyLink}</Link>
        </p>

        <button className="contact-submit" type="submit" disabled={status === 'sending'}>
          <span>{status === 'sending' ? f.sending : f.submit}</span>
          <svg viewBox="0 0 28 12" fill="none" aria-hidden="true">
            <path d="M0 6h26M20.5.5 26 6l-5.5 5.5" />
          </svg>
        </button>
      </div>

      <p className="contact-form__status" role={status === 'error' ? 'alert' : undefined}>
        {error}
      </p>
    </form>
  );
}
