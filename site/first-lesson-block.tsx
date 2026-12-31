'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/locale';
import type { PathId } from '@/content/education';
import { EducationRequestButton } from './education-conversion';
import { trackEvent } from '@/lib/analytics';

export function FirstLessonBlock({
  locale,
  selectorLabel,
  unsureLabel,
  ctaLabel,
  options,
}: {
  locale: Locale;
  selectorLabel: string;
  unsureLabel: string;
  ctaLabel: string;
  options: { id: PathId; label: string; message: string }[];
}) {
  const [selected, setSelected] = useState<PathId | 'unsure'>('unsure');

  const choose = (id: PathId | 'unsure') => {
    setSelected(id);
    trackEvent('education_path_selected', { path_id: id, placement: 'overview', locale });
  };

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
                onChange={() => choose(option.id)}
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
              onChange={() => choose('unsure')}
            />
            <span>{unsureLabel}</span>
          </label>
        </div>
      </fieldset>
      <p className="service-page__hero-cta">
        <EducationRequestButton pathId={selected} placement="trial" label={ctaLabel} />
      </p>
    </div>
  );
}
