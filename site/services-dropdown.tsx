'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { SERVICES_GROUP_LABEL, getServices, servicePath } from '@/content/services';
import { localePath, type Locale } from '@/lib/locale';

const IDLE_CLOSE_MS = 1500;

export function ServicesDropdown({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = ref.current;
    if (!details) return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const cancel = () => clearTimeout(timer);
    const arm = () => {
      cancel();
      timer = setTimeout(() => {
        details.open = false;
      }, IDLE_CLOSE_MS);
    };
    // Hover or keyboard focus inside the menu counts as activity — the idle
    // timer only fires once the user is no longer interacting with it. (The
    // menu also reveals on pure :hover via CSS, so closing the open state
    // never yanks it away from under a hovering pointer.)
    const onToggle = () => (details.open ? arm() : cancel());
    const onDocClick = (event: MouseEvent) => {
      if (!details.contains(event.target as Node)) details.open = false;
    };
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && details.open) {
        details.open = false;
        details.querySelector('summary')?.focus();
      }
    };
    const rearmIfOpen = () => {
      if (details.open) arm();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!details.contains(event.relatedTarget as Node)) rearmIfOpen();
    };

    details.addEventListener('toggle', onToggle);
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeydown);
    details.addEventListener('mouseenter', cancel);
    details.addEventListener('mouseleave', rearmIfOpen);
    details.addEventListener('focusin', cancel);
    details.addEventListener('focusout', onFocusOut);
    return () => {
      cancel();
      details.removeEventListener('toggle', onToggle);
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeydown);
      details.removeEventListener('mouseenter', cancel);
      details.removeEventListener('mouseleave', rearmIfOpen);
      details.removeEventListener('focusin', cancel);
      details.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <details ref={ref} className="site-header__dropdown">
      <summary>{SERVICES_GROUP_LABEL[locale]}</summary>
      <div className="site-header__dropdown-menu">
        {getServices(locale).map((service) => (
          <Link key={service.slug} href={localePath(locale, servicePath(service.slug))}>
            {service.navLabel}
          </Link>
        ))}
      </div>
    </details>
  );
}
