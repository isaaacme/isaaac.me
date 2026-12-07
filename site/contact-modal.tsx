'use client';

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type SyntheticEvent,
} from 'react';
import { createPortal } from 'react-dom';
import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import { trackEvent } from '@/lib/analytics';

const subscribe = () => () => {};

type Status = 'idle' | 'sending' | 'success' | 'error';
type FormCopy = Copy['extra']['form'];

const field = (data: FormData, name: string) => {
  const v = data.get(name);
  return typeof v === 'string' ? v : '';
};

export function ContactModal({
  locale,
  f,
  label,
  variant = 'btn btn--accent',
}: {
  locale: Locale;
  f: FormCopy;
  label: string;
  variant?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const open = () => {
    setStatus('idle');
    setError('');
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener('click', onBackdrop);
    return () => dialog.removeEventListener('click', onBackdrop);
  }, [mounted]);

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
          kind: 'quick',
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
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        setStatus('error');
        setError(data?.error === 'invalid_phone' ? f.phoneInvalid : response.status === 422 ? f.emailInvalid : f.error);
        return;
      }

      form.reset();
      trackEvent('generate_lead', { kind: 'quick', locale });
      setStatus('success');
    } catch {
      setStatus('error');
      setError(f.error);
    }
  };

  return (
    <>
      <button type="button" className={variant} onClick={open}>
        {label}
      </button>

      {mounted
        ? createPortal(
            <dialog
              ref={dialogRef}
              className="contact-modal"
              aria-label={f.quickTitle}
            >
              <button
                type="button"
                className="contact-modal__close"
                onClick={close}
                aria-label={f.close}
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M2 2l12 12M14 2 2 14"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {status === 'success' ? (
                <div className="contact-modal__success">
                  <span
                    className="contact-modal__success-icon"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 6 9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="contact-modal__title">{f.successTitle}</p>
                  <p className="contact-modal__sub">{f.successBody}</p>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={close}
                  >
                    {f.close}
                  </button>
                </div>
              ) : (
                <form
                  className="contact-modal__form"
                  onSubmit={handleSubmit}
                  noValidate={false}
                >
                  <p className="contact-modal__title">{f.quickTitle}</p>
                  <p className="contact-modal__sub">{f.quickSubtitle}</p>

                  <label className="contact-field">
                    <span>{f.name}</span>
                    <input name="name" autoComplete="name" required />
                  </label>

                  <label className="contact-field">
                    <span>{f.email}</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </label>

                  <label className="contact-field">
                    <span>
                      {f.phone}{' '}
                      <em className="contact-field__optional">
                        ({f.optional})
                      </em>
                    </span>
                    <input name="phone" type="tel" autoComplete="tel" />
                  </label>

                  <label className="contact-field">
                    <span>{f.projectType}</span>
                    <select name="help" required defaultValue="">
                      <option value="" disabled>
                        —
                      </option>
                      {f.helpOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="contact-field">
                    <span>
                      {f.message}{' '}
                      <em className="contact-field__optional">
                        ({f.optional})
                      </em>
                    </span>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder={f.messagePlaceholder}
                    />
                  </label>

                  <label
                    className="contact-field contact-field--hp"
                    aria-hidden="true"
                  >
                    <span>Website</span>
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>

                  <button
                    className="contact-modal__submit"
                    type="submit"
                    disabled={status === 'sending'}
                  >
                    <span>{status === 'sending' ? f.sending : f.submit}</span>
                  </button>

                  <p
                    className="contact-modal__status"
                    role={status === 'error' ? 'alert' : undefined}
                  >
                    {error}
                  </p>
                </form>
              )}
            </dialog>,
            document.body,
          )
        : null}
    </>
  );
}
