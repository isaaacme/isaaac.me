'use client';

import { useEffect, useMemo, useState } from 'react';

type Props = {
  locale: 'he' | 'en';
  selected: string | null;
  onSelect: (slotIso: string) => void;
  /** Increment to refetch (e.g. after a failed booking freed the slot). */
  refreshKey?: number;
};

const t = {
  he: {
    loading: 'טוען זמנים פנויים…',
    error: 'לא הצלחנו לטעון זמנים. נסו לרענן.',
    empty: 'אין זמנים פנויים בשלושת השבועות הקרובים — כתבו לנו ונמצא זמן.',
    pickDay: 'בחרו יום',
    pickTime: 'בחרו שעה',
  },
  en: {
    loading: 'Loading available times…',
    error: 'Could not load times. Try refreshing.',
    empty: 'No free times in the next three weeks — write to us and we\u2019ll find one.',
    pickDay: 'Pick a day',
    pickTime: 'Pick a time',
  },
};

/**
 * Fetches bookable slots for the next 21 days and renders a day list plus
 * time pills, in the visitor's own timezone. `refreshKey` remounts the inner
 * component, which is what re-triggers the fetch.
 */
export function SlotPicker(props: Props) {
  return <SlotPickerInner key={props.refreshKey ?? 0} {...props} />;
}

function SlotPickerInner({ locale, selected, onSelect }: Props) {
  const copy = t[locale];
  const [slots, setSlots] = useState<string[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [day, setDay] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const from = new Date();
    const to = new Date(from.getTime() + 21 * 24 * 60 * 60 * 1000);
    fetch(`/api/help-calls/slots?from=${encodeURIComponent(from.toISOString())}&to=${encodeURIComponent(to.toISOString())}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((json: { slots: string[] }) => {
        if (!cancelled) setSlots(json.slots);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const byDay = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const slot of slots ?? []) {
      const d = new Date(slot);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const list = map.get(key) ?? [];
      list.push(slot);
      map.set(key, list);
    }
    return [...map.entries()];
  }, [slots]);

  if (failed) return <output className="slot-picker__status">{copy.error}</output>;
  if (!slots) return <output className="slot-picker__status">{copy.loading}</output>;
  if (byDay.length === 0) return <output className="slot-picker__status">{copy.empty}</output>;

  const intl = locale === 'he' ? 'he-IL' : 'en-IL';
  const dayFmt = new Intl.DateTimeFormat(intl, { weekday: 'short', day: 'numeric', month: 'numeric' });
  const timeFmt = new Intl.DateTimeFormat(intl, { hour: '2-digit', minute: '2-digit', hour12: false });

  const activeDay = day ?? byDay[0][0];
  const times = byDay.find(([key]) => key === activeDay)?.[1] ?? [];

  return (
    <div className="slot-picker">
      <p className="slot-picker__label">{copy.pickDay}</p>
      <div className="slot-picker__days">
        {byDay.map(([key, daySlots]) => (
          <button
            key={key}
            type="button"
            className="slot-picker__day"
            data-active={key === activeDay}
            onClick={() => setDay(key)}
          >
            {dayFmt.format(new Date(daySlots[0]))}
          </button>
        ))}
      </div>
      <p className="slot-picker__label">{copy.pickTime}</p>
      <div className="slot-picker__times">
        {times.map((slot) => (
          <button
            key={slot}
            type="button"
            className="slot-picker__time"
            data-active={selected === slot}
            onClick={() => onSelect(slot)}
          >
            {timeFmt.format(new Date(slot))}
          </button>
        ))}
      </div>
    </div>
  );
}
