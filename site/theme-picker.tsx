'use client';

import type { CSSProperties } from 'react';
import { appearancePresets, useAppearance } from './style-mode';

export function ThemePicker({ locale }: { locale: 'he' | 'en' }) {
  const { preset, choose } = useAppearance();
  const hebrew = locale === 'he';

  return (
    <aside className="theme-picker" aria-label={hebrew ? 'בחירת ערכת עיצוב מלאה' : 'Complete theme preview'}>
      {appearancePresets.map((option) => (
        <button key={option.id} type="button" aria-pressed={preset.id === option.id} aria-label={`${hebrew ? option.he : option.name}: ${hebrew ? option.descriptionHe : option.description}`} data-label={hebrew ? option.he : option.name} onClick={() => choose(option.id)} style={{ '--preview-accent': option.colors[0], '--preview-secondary': option.colors[1], '--preview-paper': option.colors[2] } as CSSProperties}>
          <span aria-hidden="true" />
        </button>
      ))}
    </aside>
  );
}
