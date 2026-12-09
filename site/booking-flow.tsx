'use client';

import { useState, type SyntheticEvent } from 'react';
import { PACKAGES, type PackageId } from '@/lib/help-calls';
import { SlotPicker } from './slot-picker';

const t = {
  he: {
    pickPackage: '1. בחרו חבילה',
    pickSlot: '2. בחרו זמן',
    details: '3. פרטים ותשלום',
    calls: (n: number) => (n === 1 ? 'שיחה אחת' : `${n} שיחות`),
    perCall: 'לשיחה',
    name: 'שם מלא',
    email: 'אימייל',
    phone: 'טלפון',
    notes: 'מה תרצו לפתור? (לא חובה)',
    pay: 'לתשלום ולקביעת השיחה',
    paying: 'מעביר לתשלום…',
    pickSlotFirst: 'צריך לבחור יום ושעה קודם',
    errSlotGone: 'הזמן שנבחר כבר לא פנוי — בחרו זמן אחר.',
    errGeneric: 'משהו השתבש. נסו שוב, או כתבו לנו.',
    secureNote: 'התשלום באתר מאובטח של חשבונית ירוקה. חשבונית מס־קבלה נשלחת אוטומטית. השיחה מתקיימת בשפה שמתאימה לך.',
  },
  en: {
    pickPackage: '1. Pick a package',
    pickSlot: '2. Pick a time',
    details: '3. Details & payment',
    calls: (n: number) => (n === 1 ? 'One call' : `${n} calls`),
    perCall: 'per call',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone',
    notes: 'What do you want to solve? (optional)',
    pay: 'Pay & book the call',
    paying: 'Redirecting to payment…',
    pickSlotFirst: 'Pick a day and time first',
    errSlotGone: 'That time is no longer free — pick another.',
    errGeneric: 'Something went wrong. Try again, or write to us.',
    secureNote: 'Payment is on Green Invoice\u2019s secure page. A tax invoice/receipt is emailed automatically.',
  },
};

/**
 * The full paid booking flow: package → slot → details → redirect to the
 * Green Invoice hosted payment page. The booking itself is created
 * server-side once the payment webhook arrives.
 */
export function BookingFlow({ locale }: { locale: 'he' | 'en' }) {
  const copy = t[locale];
  const [packageId, setPackageId] = useState<PackageId>('single');
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const pkg = PACKAGES[packageId];
  const timeFmt = new Intl.DateTimeFormat(locale === 'he' ? 'he-IL' : 'en-IL', {
    weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false,
  });

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (!slot) {
      setError(copy.pickSlotFirst);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/help-calls/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageId,
          slot,
          name,
          email,
          phone,
          notes,
          locale,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }),
      });
      const json = (await res.json()) as { paymentUrl?: string; error?: string };
      if (res.ok && json.paymentUrl) {
        window.location.assign(json.paymentUrl);
        return;
      }
      if (json.error === 'slot_held' || json.error === 'slot_unavailable') {
        setError(copy.errSlotGone);
        setSlot(null);
        setRefreshKey((k) => k + 1);
      } else {
        setError(copy.errGeneric);
      }
    } catch {
      setError(copy.errGeneric);
    }
    setSubmitting(false);
  }

  return (
    <div className="booking-flow">
      <fieldset className="booking-flow__step">
        <legend className="booking-flow__legend">{copy.pickPackage}</legend>
        <div className="booking-flow__packages">
          {(Object.keys(PACKAGES) as PackageId[])
          .filter((id) => id !== 'test' || (typeof window !== 'undefined' && window.location.search.includes('test')))
          .map((id) => {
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
        <legend className="booking-flow__legend">{copy.pickSlot}</legend>
        <SlotPicker locale={locale} selected={slot} onSelect={setSlot} refreshKey={refreshKey} />
      </fieldset>

      <form className="booking-flow__step booking-flow__form" onSubmit={submit}>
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
        {slot ? (
          <p className="booking-flow__summary">
            {pkg[locale].name} · {timeFmt.format(new Date(slot))} · ₪{pkg.price.toLocaleString('he-IL')}
          </p>
        ) : null}
        {error ? <p className="booking-flow__error" role="alert">{error}</p> : null}
        <button className="btn btn--accent booking-flow__pay" type="submit" disabled={submitting || !slot}>
          {submitting ? copy.paying : copy.pay}
        </button>
        <p className="booking-flow__note">{copy.secureNote}</p>
      </form>
    </div>
  );
}
