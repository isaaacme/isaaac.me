'use client';

import { useEffect, useState } from 'react';

const t = {
  he: {
    confirming: 'מאשרים את התשלום…',
    confirmed: 'השיחה נקבעה!',
    confirmedBody: (slot: string) => `התשלום עבר והשיחה נקבעה ל־${slot}. שלחנו לך אימייל עם כל הפרטים וקישור לשיחה.`,
    bundleNote: 'אם קנית חבילה, קיבלת גם אימייל עם קישור אישי לתיאום שאר השיחות.',
    failed: 'התשלום לא הושלם',
    failedBody: 'לא חויבת. אפשר לחזור ולנסות שוב — הזמן עדיין שמור לך לחצי שעה.',
    taken: 'התשלום עבר, אבל הזמן נתפס',
    takenBody: 'מצד עצמו — מישהו אחר תפס את הזמן בדיוק באותה שניה. ניצור איתך קשר תוך שעות ספורות לתיאום מחדש או החזר מלא.',
    back: 'חזרה לדף השירות',
    missing: 'לא נמצאה הזמנה. אם שילמת — כתוב לנו ונפתור.',
  },
  en: {
    confirming: 'Confirming your payment…',
    confirmed: 'Your call is booked!',
    confirmedBody: (slot: string) => `Payment went through and the call is set for ${slot}. We emailed you the details and the call link.`,
    bundleNote: 'If you bought a bundle, you also got an email with a personal link for booking the rest of your calls.',
    failed: 'Payment didn\u2019t complete',
    failedBody: 'You were not charged. You can go back and try again — your time is still held for half an hour.',
    taken: 'Paid, but the slot was just taken',
    takenBody: 'Rare bad luck — someone grabbed that time in the exact same moment. We\u2019ll contact you within a few hours to rebook or refund in full.',
    back: 'Back to the service page',
    missing: 'Order not found. If you paid — write to us and we\u2019ll sort it out.',
  },
};

type OrderState = {
  status: 'pending' | 'paid' | 'failed' | 'unpaid-slot-taken';
  slotIso: string;
} | null;

/** Payment return page: polls the order until the webhook confirms it. */
export function BookingReturn({ locale }: { locale: 'he' | 'en' }) {
  const copy = t[locale];
  const [params, setParams] = useState({ orderId: '', outcome: '', ready: false });
  useEffect(() => {
    const timer = setTimeout(() => {
      const q = new URLSearchParams(window.location.search);
      setParams({ orderId: q.get('order') ?? '', outcome: q.get('status') ?? '', ready: true });
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  const { orderId, outcome } = params;
  const [order, setOrder] = useState<OrderState>(null);
  const [gaveUp, setGaveUp] = useState(false);

  useEffect(() => {
    if (!orderId || outcome !== 'success') return;
    let tries = 0;
    const timer = setInterval(async () => {
      tries += 1;
      try {
        const res = await fetch(`/api/help-calls/order?id=${encodeURIComponent(orderId)}`);
        if (res.ok) {
          const json = (await res.json()) as NonNullable<OrderState>;
          if (json.status !== 'pending') {
            setOrder(json);
            clearInterval(timer);
            return;
          }
        }
      } catch {
        // keep polling — transient network trouble shouldn't strand a payer
      }
      if (tries > 20) {
        setGaveUp(true);
        clearInterval(timer);
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [orderId, outcome]);

  const intl = locale === 'he' ? 'he-IL' : 'en-IL';
  const fmt = new Intl.DateTimeFormat(intl, {
    weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false,
  });
  const serviceHref = locale === 'en' ? '/en/services/help-calls' : '/services/help-calls';

  let heading = copy.confirming;
  let body: string | null = null;
  let extra: string | null = null;

  if (!orderId && params.ready) {
    heading = copy.missing;
  } else if (outcome !== 'success') {
    heading = copy.failed;
    body = copy.failedBody;
  } else if (order?.status === 'paid') {
    heading = copy.confirmed;
    body = copy.confirmedBody(fmt.format(new Date(order.slotIso)));
    extra = copy.bundleNote;
  } else if (order?.status === 'unpaid-slot-taken') {
    heading = copy.taken;
    body = copy.takenBody;
  } else if (gaveUp) {
    heading = copy.confirming;
    body = locale === 'he'
      ? 'האישור לוקח יותר זמן ממה שציפינו. אם קיבלת חשבונית במייל — הכל בסדר, השיחה תיזמן ונשלח אישור.'
      : 'Confirmation is taking longer than expected. If you got an invoice by email — all good, the call will be booked and confirmed.';
  }

  return (
    <div className="booking-return">
      <h1 className="booking-return__heading">{heading}</h1>
      {body ? <p className="booking-return__body">{body}</p> : null}
      {extra ? <p className="booking-return__body">{extra}</p> : null}
      <a className="btn btn--ghost" href={serviceHref}>{copy.back}</a>
    </div>
  );
}
