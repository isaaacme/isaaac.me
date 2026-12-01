'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localeMeta, localizedPathname, otherLocale, type Locale } from '@/lib/locale';

export function LocaleSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? '/';
  const target = otherLocale(locale);
  return (
    <Link
      className="site-header__locale"
      href={localizedPathname(pathname, target)}
      hrefLang={localeMeta[target].lang}
      aria-label={`${localeMeta[locale].label} / ${localeMeta[target].label} — ${locale === 'he' ? 'מעבר לאנגלית' : 'Switch to Hebrew'}`}
    >
      <span className="is-current">{localeMeta[locale].label}</span>
      <span className="site-header__locale__sep" aria-hidden="true">/</span>
      <span className="is-target">{localeMeta[target].label}</span>
    </Link>
  );
}
