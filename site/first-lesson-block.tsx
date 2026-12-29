'use client';

import { useState } from 'react';
import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import type { PathId } from '@/content/education';
import { ContactModal } from './contact-modal';

export function FirstLessonBlock({
  locale,
  f,
  selectorLabel,
  unsureLabel,
  ctaLabel,
  options,
}: {
  locale: Locale;
  f: Copy['extra']['form'];
  selectorLabel: string;
  unsureLabel: string;
  ctaLabel: string;
  options: { id: PathId; label: string; message: string }[];
}) {
  const [selected, setSelected] = useState<PathId | 'unsure'>('unsure');

  const activeMessage =
    selected === 'unsure'
      ? locale === 'he'
        ? 'מעוניין/ת במפגש ראשון — עדיין לא בטוח/ה איזה מסלול מתאים'
        : 'Interested in a first lesson — not sure which path fits yet'
      : options.find((option) => option.id === selected)?.message ?? '';

  return (
    <div className="first-lesson">
      <fieldset className="first-lesson__selector">
        <legend className="first-lesson__legend">{selectorLabel}</legend>
        <div className="first-lesson__options">
          {options.map((option) => (
            <label key={option.id} className="first-lesson__option" data-active={selected === option.id}>
              <input
                type="radio"
                name="first-lesson-path"
                value={option.id}
                checked={selected === option.id}
                onChange={() => setSelected(option.id)}
              />
              <span>{option.label}</span>
            </label>
          ))}
          <label className="first-lesson__option" data-active={selected === 'unsure'}>
            <input
              type="radio"
              name="first-lesson-path"
              value="unsure"
              checked={selected === 'unsure'}
              onChange={() => setSelected('unsure')}
            />
            <span>{unsureLabel}</span>
          </label>
        </div>
      </fieldset>
      <p className="service-page__hero-cta">
        <ContactModal
          key={selected}
          locale={locale}
          f={f}
          label={ctaLabel}
          variant="btn btn--accent"
          defaultMessage={activeMessage}
        />
      </p>
    </div>
  );
}
