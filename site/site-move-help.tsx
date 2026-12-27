'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import { localePath, type Locale } from '@/lib/locale';
import { trackEvent } from '@/lib/analytics';
import { Spot } from './spots';
import type { siteMoveCopy } from './site-move-copy';

type HelpCopy = ReturnType<typeof siteMoveCopy>;
type Status = 'idle' | 'sending' | 'success' | 'error';

const field = (data: FormData, name: string) => {
  const value = data.get(name);
  return typeof value === 'string' ? value : '';
};

const helpOptionValues = ['done-for-you', 'guided-session', 'not-sure'];

export function SiteMoveHelp({ locale, t }: { locale: Locale; t: HelpCopy }) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [interest, setInterest] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [visible, setVisible] = useState(false);
  const [compact, setCompact] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const helpPanel = useRef<HTMLDivElement>(null);
  const sent = status === 'success';

  useEffect(() => {
    const form = helpPanel.current?.querySelector(sent ? '.site-move__help-success' : 'form');
    const gate = form?.closest('.site-move')?.querySelector('.site-move__panel');
    if (!form || !gate || dismissed) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = form.getBoundingClientRect();
      const pastGate = gate.getBoundingClientRect().top <= window.innerHeight / 2;
      setVisible(pastGate && (rect.top >= window.innerHeight || rect.bottom <= 0));
      setCompact(window.innerWidth <= 960);
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    resize.observe(gate);
    resize.observe(form);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [dismissed, sent]);

  async function submit(event: SyntheticEvent<HTMLFormElement>, fromDock = false) {
    event.preventDefault();
    if (status === 'sending') return;
    if (fromDock && compact) {
      document.getElementById('help-name')?.focus({ preventScroll: true });
      document.getElementById('help-interest')?.scrollIntoView({ block: 'center' });
      return;
    }
    const data = new FormData(event.currentTarget);
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'site-move-help',
          locale,
          name: field(data, 'name'),
          email: field(data, 'email'),
          phone: field(data, 'phone'),
          help: field(data, 'interest'),
          site: field(data, 'site'),
          message: field(data, 'message'),
          website: field(data, 'website'),
        }),
      });
      if (!response.ok) {
        throw new Error(response.status === 429 ? t.tooMany : response.status === 422 ? t.helpInvalid : t.helpSendFailed);
      }
      trackEvent('generate_lead', { kind: 'site-move-help', locale });
      setStatus('success');
      if (!fromDock) setDismissed(true);
    } catch (cause) {
      setStatus('error');
      setError(cause instanceof Error ? cause.message : t.helpSendFailed);
    }
  }

  return (
    <>
    {!dismissed && (
      <form className="site-move__dock" aria-label={t.helpBarTitle} inert={!visible} data-visible={visible} onSubmit={event => submit(event, true)}>
        <Image src="/images/isaac/portrait.webp" width={48} height={48} alt="" />
        {status === 'success' ? (
          <output>{t.helpSuccessTitle} {t.helpSuccessBody}</output>
        ) : (
          <>
            <strong>{t.helpBarTitle}</strong>
            <select name="interest" aria-label={t.helpOptionsLabel} required value={interest} onChange={e => setInterest(e.target.value)}>
              <option disabled value="">{t.helpBarPrompt}</option>
              {t.helpBarOptions.map((label, i) => <option key={label} value={helpOptionValues[i]}>{label}</option>)}
              {interest === 'not-sure' && <option value="not-sure">{t.helpOptions[2]}</option>}
            </select>
            {!compact && <>
              <input name="name" autoComplete="name" aria-label={t.helpName} placeholder={t.helpName} value={name} onChange={e => setName(e.target.value)} required />
              <input name="email" type="email" autoComplete="email" aria-label={t.helpEmail} placeholder={t.helpEmail} value={email} onChange={e => setEmail(e.target.value)} dir="ltr" required />
              <label className="site-move__trap" htmlFor="help-dock-trap" aria-hidden="true">{t.honeypot}</label>
              <input id="help-dock-trap" className="site-move__trap" name="website" aria-hidden="true" tabIndex={-1} autoComplete="off" />
            </>}
            <button className="btn btn--accent" disabled={status === 'sending'}>
              {status === 'sending' ? t.helpSending : compact ? t.helpBarNext : t.helpBarSend}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            {error && <p role="alert">{error}</p>}
          </>
        )}
        <button className="site-move__dock-close" type="button" aria-label={t.helpBarClose} onClick={() => setDismissed(true)}><X size={18} /></button>
      </form>
    )}
    <section className="site-move__help" id="site-move-help" aria-labelledby="site-move-help-title">
      <div className="site-move__help-copy">
        <figure>
          <Image src="/images/isaac/portrait.webp" alt="" width={900} height={1200} sizes="(max-width: 640px) 150px, 240px" />
          <figcaption>{locale === 'he' ? 'יצחק פלדמן' : 'Isaac Feldman'}</figcaption>
        </figure>
        <h2 id="site-move-help-title">{t.helpTitle}</h2>
        <p>{t.helpLead}</p>
        <p>{t.helpNote}</p>
      </div>
      <div ref={helpPanel} className="site-move__help-panel">
        {status === 'success' ? (
          <div className="site-move__help-success">
            <Spot name="proposal" />
            <h3>{t.helpSuccessTitle}</h3>
            <p>{t.helpSuccessBody}</p>
          </div>
        ) : (
          <form className="site-move__help-form" onSubmit={submit}>
            <label className="site-move__field site-move__field--wide" htmlFor="help-interest">
              <span>{t.helpOptionsLabel}</span>
              <select id="help-interest" name="interest" required value={interest} onChange={e => setInterest(e.target.value)}>
                <option value="" disabled>—</option>
                {t.helpOptions.map((option, index) => <option key={option} value={helpOptionValues[index]}>{option}</option>)}
              </select>
            </label>
            <div className="site-move__help-grid">
              <label className="site-move__field" htmlFor="help-name">
                <span>{t.helpName}</span>
                <input id="help-name" name="name" autoComplete="name" required value={name} onChange={e => setName(e.target.value)} />
              </label>
              <label className="site-move__field" htmlFor="help-email">
                <span>{t.helpEmail}</span>
                <input id="help-email" name="email" type="email" autoComplete="email" dir="ltr" required value={email} onChange={e => setEmail(e.target.value)} />
              </label>
              <label className="site-move__field" htmlFor="help-site">
                <span>{t.helpSite} <small>({t.optional})</small></span>
                <input id="help-site" name="site" type="text" inputMode="url" autoCapitalize="none" spellCheck={false} placeholder={t.websitePlaceholder} dir="ltr" />
              </label>
              <label className="site-move__field" htmlFor="help-phone">
                <span>{t.helpPhone} <small>({t.optional})</small></span>
                <input id="help-phone" name="phone" type="tel" autoComplete="tel" dir="ltr" />
              </label>
            </div>
            <label className="site-move__field site-move__field--wide" htmlFor="help-message">
              <span>{t.helpMessage} <small>({t.optional})</small></span>
              <textarea id="help-message" name="message" rows={3} maxLength={1000} placeholder={t.helpMessagePlaceholder} />
            </label>
            <div className="site-move__trap" aria-hidden="true"><label htmlFor="help-trap">{t.honeypot}</label><input id="help-trap" name="website" tabIndex={-1} autoComplete="off" /></div>
            <button className="btn btn--accent" type="submit" disabled={status === 'sending'}>{status === 'sending' ? t.helpSending : t.helpSubmit}<ArrowRight aria-hidden="true" size={18} /></button>
            {error && <p className="site-move__error" role="alert">{error}</p>}
            <small>{t.helpPrivacy} <Link href={localePath(locale, '/privacy')}>{t.privacyLink}</Link>.</small>
          </form>
        )}
      </div>
    </section>
    </>
  );
}
