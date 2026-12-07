'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';
import { LocaleSwitch } from './locale-switch';
import { SERVICES_GROUP_LABEL, getServices, servicePath } from '@/content/services';

export function MobileNav({ locale, copy }: { locale: Locale; copy: Copy }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const nav = copy.extra.nav;
  return (
    <div className="mobile-nav">
      <button
        type="button"
        className="site-header__burger"
        aria-expanded={open}
        aria-label={open ? nav.closeMenu : nav.menu}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M2 2l14 14M16 2 2 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 20 14" fill="none" aria-hidden="true">
            <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {open && (
        <nav className="mobile-nav__panel" aria-label={copy.chrome.mainNav}>
          <Link href={localePath(locale, '/projects')}>{nav.work}</Link>
          <Link href={localePath(locale, '/posts')}>{nav.articles}</Link>
          <p className="mobile-nav__group">{SERVICES_GROUP_LABEL[locale]}</p>
          {getServices(locale).map((service) => (
            <Link key={service.slug} className="mobile-nav__service" href={localePath(locale, servicePath(service.slug))}>
              {service.navLabel}
            </Link>
          ))}
          <Link href={localePath(locale, '/contact')}>{nav.contact}</Link>
          <div className="mobile-nav__locale">
            <LocaleSwitch locale={locale} />
          </div>
        </nav>
      )}
    </div>
  );
}
