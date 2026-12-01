import { en, enExtra } from './copy-en';
import { he, heExtra } from './copy-he';
import type { Locale } from '@/lib/locale';

export type Copy = typeof he & { extra: typeof heExtra };

const dict: Record<Locale, Copy> = {
  he: { ...he, extra: heExtra },
  en: { ...(en as unknown as typeof he), extra: enExtra as unknown as typeof heExtra },
};

export function getCopy(locale: Locale): Copy {
  return dict[locale];
}
