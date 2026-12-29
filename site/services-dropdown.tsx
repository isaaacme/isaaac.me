'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { SERVICES_GROUP_LABEL, getServices, servicePath } from '@/content/services';
import { getEducationCopy } from '@/content/education';
import { localePath, type Locale } from '@/lib/locale';

export function ServicesDropdown({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = ref.current;
    if (!details) return;

    const onDocClick = (event: MouseEvent) => {
      if (!details.contains(event.target as Node)) details.open = false;
    };
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && details.open) {
        details.open = false;
        details.querySelector('summary')?.focus();
      }
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!details.contains(event.relatedTarget as Node)) details.open = false;
    };

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeydown);
    details.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeydown);
      details.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <details ref={ref} className="site-header__dropdown">
      <summary>{SERVICES_GROUP_LABEL[locale]}</summary>
      <div className="site-header__dropdown-menu">
        <p className="site-header__dropdown-group">{locale === 'he' ? 'ללמוד AI' : 'Learn AI'}</p>
        {getServices(locale)
          .filter((service) => service.slug === 'ai-training')
          .map((service) => (
            <Link key={service.slug} href={localePath(locale, servicePath(service.slug))}>
              {service.navLabel}
            </Link>
          ))}
        {getEducationCopy(locale).hubs.map((hub) => (
          <Link key={hub.slug} href={localePath(locale, `/services/${hub.slug}`)}>
            {hub.navLabel}
          </Link>
        ))}
        <p className="site-header__dropdown-group">{locale === 'he' ? 'שירותי ביצוע' : 'Implementation services'}</p>
        {getServices(locale)
          .filter((service) => service.slug !== 'ai-training')
          .map((service) => (
            <Link key={service.slug} href={localePath(locale, servicePath(service.slug))}>
              {service.navLabel}
            </Link>
          ))}
      </div>
    </details>
  );
}
