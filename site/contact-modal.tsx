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
  defaultMessage,
}: {
  locale: Locale;
  f: FormCopy;
  label: string;
  variant?: string;
  /** Pre-filled message textarea content, e.g. the training path the visitor asked about. */
  defaultMessage?: string;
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

                  <p className="sentence-form sentence-form--light">
                    {f.sentence.s1}{' '}
                    <input
                      name="name"
                      className="sentence-blank"
                      aria-label={f.name}
                      autoComplete="name"
                      enterKeyHint="next"
                      placeholder={f.sentence.namePh}
                      required
                      size={Math.max(4, f.sentence.namePh.length)}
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
                      aria-label={`${f.message} (${f.optional})`}
                      rows={1}
                      placeholder={f.sentence.messagePh}
                      defaultValue={defaultMessage}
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
                      size={Math.max(4, f.sentence.phonePh.length)}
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
                      size={Math.max(4, f.sentence.emailPh.length)}
                    />
                    {f.sentence.s6}
                  </p>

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
