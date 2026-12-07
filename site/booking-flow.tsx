'use client';

import { useState, type SyntheticEvent } from 'react';
import { PACKAGES, type PackageId } from '@/lib/help-calls';

const t = {
  he: {
    pickPackage: '1. בחרו חבילה',
    pickTime: '2. מתי נוח לך?',
    details: '3. פרטים',
    calls: (n: number) => (n === 1 ? 'שיחה אחת' : `${n} שיחות`),
    perCall: 'לשיחה',
    date: 'יום מועדף',
    window: 'שעות נוחות',
    windows: { any: 'גמיש/ת', morning: 'בוקר', noon: 'צהריים', evening: 'ערב' },
    name: 'שם מלא',
    email: 'אימייל',
    phone: 'טלפון',
    notes: 'מה תרצו לפתור? (לא חובה)',
    submit: 'לשליחת הבקשה',
    sending: 'שולח…',
    errGeneric: 'משהו השתבש. נסו שוב, או כתבו לנו ישירות.',
    doneTitle: 'הבקשה נשלחה!',
    doneBody: 'אחזור אליך בהקדם — בדרך כלל תוך יום עבודה — לתיאום השעה המדויקת ואופן התשלום.',
    note: 'אחרי השליחה אחזור אליך לאישור הזמן ולתשלום. אין חיוב באתר בשלב זה.',
  },
  en: {
    pickPackage: '1. Pick a package',
    pickTime: '2. What suits you?',
    details: '3. Your details',
    calls: (n: number) => (n === 1 ? 'One call' : `${n} calls`),
    perCall: 'per call',
    date: 'Preferred day',
    window: 'Time of day',
    windows: { any: 'Flexible', morning: 'Morning', noon: 'Afternoon', evening: 'Evening' },
    name: 'Full name',
    email: 'Email',
    phone: 'Phone',
    notes: 'What do you want to solve? (optional)',
    submit: 'Send the request',
    sending: 'Sending…',
    errGeneric: 'Something went wrong. Try again, or write to us directly.',
    doneTitle: 'Request sent!',
    doneBody: 'I\u2019ll get back to you soon — usually within one business day — to set the exact time and arrange payment.',
    note: 'After sending, I\u2019ll confirm the time and payment with you. Nothing is charged on the site at this stage.',
  },
};

/**
 * Interim booking flow: package + preferred time + details, emailed to the
 * owner who coordinates scheduling and payment manually. Replaced by the
 * full TidyCal + Green Invoice flow once credentials are wired.
 */
export function BookingFlow({ locale }: { locale: 'he' | 'en' }) {
  const copy = t[locale];
  const [packageId, setPackageId] = useState<PackageId>('single');
  const [date, setDate] = useState('');
  const [window_, setWindow] = useState<keyof typeof copy.windows>('any');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const pkg = PACKAGES[packageId];

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/help-calls/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageId,
          date,
          window: window_,
          name,
          email,
          phone,
          notes,
          locale,
        }),
      });
      if (res.ok) {
        setDone(true);
        return;
      }
      setError(copy.errGeneric);
    } catch {
      setError(copy.errGeneric);
    }
    setSubmitting(false);
  }

  if (done) {
    return (
      <div className="booking-return">
        <h3 className="booking-return__heading">{copy.doneTitle}</h3>
        <p className="booking-return__body">{copy.doneBody}</p>
      </div>
    );
  }

  return (
    <form className="booking-flow" onSubmit={submit}>
      <fieldset className="booking-flow__step">
        <legend className="booking-flow__legend">{copy.pickPackage}</legend>
        <div className="booking-flow__packages">
          {(Object.keys(PACKAGES) as PackageId[]).map((id) => {
            const p = PACKAGES[id];
            return (
              <button
                key={id}
                type="button"
                className="booking-flow__package"
                data-active={packageId === id}
                onClick={() => setPackageId(id)}
              >
                <span className="booking-flow__package-name">{copy.calls(p.calls)}</span>
                <span className="booking-flow__package-price">₪{p.price.toLocaleString('he-IL')}</span>
                {p.calls > 1 ? (
                  <span className="booking-flow__package-per">
                    ₪{Math.round(p.price / p.calls).toLocaleString('he-IL')} {copy.perCall}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="booking-flow__step">
        <legend className="booking-flow__legend">{copy.pickTime}</legend>
        <div className="booking-flow__fields">
          <label className="booking-flow__field">
            <span>{copy.date}</span>
            <input
              type="date"
              value={date}
              min={new Date().toISOString().slice(0, 10)}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label className="booking-flow__field">
            <span>{copy.window}</span>
            <select
              value={window_}
              onChange={(e) => setWindow(e.target.value as keyof typeof copy.windows)}
            >
              {(Object.keys(copy.windows) as Array<keyof typeof copy.windows>).map((key) => (
                <option key={key} value={key}>{copy.windows[key]}</option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className="booking-flow__step">
        <legend className="booking-flow__legend">{copy.details}</legend>
        <div className="booking-flow__fields">
          <label className="booking-flow__field">
            <span>{copy.name}</span>
            <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
          <label className="booking-flow__field">
            <span>{copy.email}</span>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" dir="ltr" />
          </label>
          <label className="booking-flow__field">
            <span>{copy.phone}</span>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" dir="ltr" />
          </label>
          <label className="booking-flow__field booking-flow__field--wide">
            <span>{copy.notes}</span>
            <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
        </div>
      </fieldset>

      <p className="booking-flow__summary">
        {pkg[locale].name} · ₪{pkg.price.toLocaleString('he-IL')}
      </p>
      {error ? <p className="booking-flow__error" role="alert">{error}</p> : null}
      <button className="btn btn--accent booking-flow__pay" type="submit" disabled={submitting}>
        {submitting ? copy.sending : copy.submit}
      </button>
      <p className="booking-flow__note">{copy.note}</p>
    </form>
  );
}
