'use client';

import { useEffect, useState, type SyntheticEvent } from 'react';
import { SlotPicker } from './slot-picker';

const t = {
  he: {
    loading: 'טוען…',
    invalid: 'הקישור לא תקין או שכל השיחות נוצלו. אם נראה לך שזו טעות — כתוב לנו.',
    remaining: (n: number, name: string) => `היי ${name}, נשארו לך ${n} שיחות בתשלום.`,
    pick: 'בחרו זמן לשיחה הבאה:',
    notes: 'מה תרצו לפתור הפעם? (לא חובה)',
    book: 'לקביעת השיחה',
    booking: 'קובע…',
    done: 'השיחה נקבעה!',
    doneBody: (slot: string, left: number) =>
      left > 0 ? `נקבע ל־${slot}. נשארו עוד ${left} שיחות — אפשר לחזור לקישור הזה כשתרצה לתאם.` : `נקבע ל־${slot}. ניצלת את כל השיחות בחבילה.`,
    errSlotGone: 'הזמן שנבחר כבר לא פנוי — בחרו זמן אחר.',
    errExpired: 'תוקף החבילה פג (חודשיים מהרכישה). אם נראה לך שזו טעות — כתוב לנו.',
    errGeneric: 'משהו השתבש. נסו שוב.',
  },
  en: {
    loading: 'Loading…',
    invalid: 'This link is invalid or all calls were used. If that seems wrong — write to us.',
    remaining: (n: number, name: string) => `Hi ${name}, you have ${n} pre-paid calls left.`,
    pick: 'Pick a time for your next call:',
    notes: 'What do you want to solve this time? (optional)',
    book: 'Book the call',
    booking: 'Booking…',
    done: 'Your call is booked!',
    doneBody: (slot: string, left: number) =>
      left > 0 ? `Set for ${slot}. You have ${left} calls left — come back to this link whenever you want to schedule.` : `Set for ${slot}. You\u2019ve used all the calls in your bundle.`,
    errSlotGone: 'That time is no longer free — pick another.',
    errExpired: 'The bundle expired (two months from purchase). If that seems wrong — write to us.',
    errGeneric: 'Something went wrong. Try again.',
  },
};

/** Bundle redemption: book pre-paid calls using the personal token link. */
export function RedeemFlow({ locale }: { locale: 'he' | 'en' }) {
  const copy = t[locale];
  const [token, setToken] = useState<string | null>(null);
  const [info, setInfo] = useState<{ remaining: number; name: string } | null>(null);
  const [invalid, setInvalid] = useState(false);
  const [slot, setSlot] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [booked, setBooked] = useState<{ slot: string; remaining: number } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setToken(new URLSearchParams(window.location.search).get('token') ?? '');
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!token) return;
    fetch(`/api/help-calls/redeem?token=${encodeURIComponent(token)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((json) => {
        if (json.remaining > 0) setInfo(json);
        else setInvalid(true);
      })
      .catch(() => setInvalid(true));
  }, [token]);

  if (invalid || token === '') return <p className="booking-return__body">{copy.invalid}</p>;
  if (!info) return <output className="slot-picker__status">{copy.loading}</output>;

  const intl = locale === 'he' ? 'he-IL' : 'en-IL';
  const fmt = new Intl.DateTimeFormat(intl, {
    weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false,
  });

  if (booked) {
    return (
      <div className="booking-return">
        <h1 className="booking-return__heading">{copy.done}</h1>
        <p className="booking-return__body">{copy.doneBody(fmt.format(new Date(booked.slot)), booked.remaining)}</p>
      </div>
    );
  }

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (!slot) return;
    setBusy(true);
    try {
      const res = await fetch('/api/help-calls/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          slot,
          notes,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; remaining?: number; error?: string };
      if (res.ok && json.ok) {
        setBooked({ slot: slot!, remaining: json.remaining ?? 0 });
        return;
      }
      if (json.error === 'slot_unavailable' || json.error === 'booking_failed') {
        setError(copy.errSlotGone);
        setSlot(null);
        setRefreshKey((k) => k + 1);
      } else if (json.error === 'expired') {
        setError(copy.errExpired);
      } else if (json.error === 'no_credits') {
        setInvalid(true);
      } else {
        setError(copy.errGeneric);
      }
    } catch {
      setError(copy.errGeneric);
    }
    setBusy(false);
  }

  return (
    <form className="redeem-flow" onSubmit={submit}>
      <p className="redeem-flow__remaining">{copy.remaining(info.remaining, info.name)}</p>
      <p className="booking-flow__legend">{copy.pick}</p>
      <SlotPicker locale={locale} selected={slot} onSelect={setSlot} refreshKey={refreshKey} />
      <label className="booking-flow__field booking-flow__field--wide redeem-flow__notes">
        <span>{copy.notes}</span>
        <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </label>
      {error ? <p className="booking-flow__error" role="alert">{error}</p> : null}
      <button className="btn btn--accent booking-flow__pay" type="submit" disabled={busy || !slot}>
        {busy ? copy.booking : copy.book}
      </button>
    </form>
  );
}
