'use client';

import { useState, type SyntheticEvent } from 'react';
import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';
import { trackEvent } from '@/lib/analytics';

type Status = 'idle' | 'sending' | 'success' | 'error';

const field = (data: FormData, name: string) => {
  const v = data.get(name);
  return typeof v === 'string' ? v : '';
};

export function ContactForm({ locale, copy }: { locale: Locale; copy: Copy }) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const f = copy.extra.form;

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
          kind: 'contact',
          locale,
          name: field(data, 'name'),
          email: field(data, 'email'),
          phone: field(data, 'phone'),
          help: field(data, 'help'),
          message: field(data, 'message'),
          website: field(data, 'website'),
        }),
      });

      if (!response.ok) {
        setStatus('error');
        setError(response.status === 422 ? f.emailInvalid : f.error);
        return;
      }

      form.reset();
      trackEvent('generate_lead', { kind: 'full', locale });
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

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-label={copy.contact.formAria}>
      <div className="contact-form__grid">
        <div className="contact-form__details">
          <label className="contact-field">
            <span>{f.name}</span>
            <input name="name" autoComplete="name" required />
          </label>

          <label className="contact-field">
            <span>{f.email}</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>

          <label className="contact-field">
            <span>
              {f.phone} <em className="contact-field__optional">({f.optional})</em>
            </span>
            <input name="phone" type="tel" autoComplete="tel" />
          </label>

          <label className="contact-field">
            <span>{f.help}</span>
            <select name="help" required defaultValue="">
              <option value="" disabled>—</option>
              {f.helpOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="contact-field contact-field--message">
          <span>{f.message}</span>
          <textarea name="message" rows={6} required />
        </label>
      </div>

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
