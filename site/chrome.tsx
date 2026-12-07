import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';
import { SERVICES_GROUP_LABEL, getServices, servicePath } from '@/content/services';
import { ContactModal } from './contact-modal';
import { LocaleSwitch } from './locale-switch';
import { MobileNav } from './mobile-nav';
import { SketchFilters } from './sketch';

export function SiteHeader({ locale, copy }: { locale: Locale; copy: Copy }) {
  return (
    <header className="site-header">
      <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }} focusable="false">
        <filter id="liquid-glass" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="5" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="14" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <SketchFilters />
      </svg>
      <Link className="site-header__logo" href={localePath(locale, '/')} aria-label={copy.chrome.logoLabel}>
        isaaac/ai <sup>©</sup>
      </Link>
      <nav className="site-header__nav" aria-label={copy.chrome.mainNav}>
        <Link href={localePath(locale, '/projects')}>{copy.extra.nav.work}</Link>
        <details className="site-header__dropdown">
          <summary>{SERVICES_GROUP_LABEL[locale]}</summary>
          <div className="site-header__dropdown-menu">
            {getServices(locale).map((service) => (
              <Link key={service.slug} href={localePath(locale, servicePath(service.slug))}>
                {service.navLabel}
              </Link>
            ))}
          </div>
        </details>
        <Link href={localePath(locale, '/posts')}>{copy.extra.nav.articles}</Link>
        <ContactModal
          locale={locale}
          f={copy.extra.form}
          label={copy.extra.nav.contact}
          variant="site-header__navlink"
        />
        <LocaleSwitch locale={locale} />
      </nav>
      <div className="site-header__mobile">
        <ContactModal
          locale={locale}
          f={copy.extra.form}
          label={copy.extra.nav.contact}
          variant="btn btn--accent site-header__cta"
        />
        <MobileNav locale={locale} copy={copy} />
      </div>
    </header>
  );
}

export function SiteFooter({ locale, copy }: { locale: Locale; copy: Copy }) {
  const year = new Date().getFullYear();
  return (
    <footer className="studio-footer">
      <div className="studio-footer__lead">
        <Link className="studio-footer__logo" href={localePath(locale, '/')} aria-label={copy.chrome.logoLabel}>
          isaaac/ai <sup>©</sup>
        </Link>
        <p className="studio-footer__statement">{copy.extra.footer.statement}</p>
      </div>

      <div className="studio-footer__directory">
        <div className="studio-footer__group">
          <p className="studio-footer__label">{copy.extra.footer.nav}</p>
          <div className="studio-footer__links">
            <Link href={localePath(locale, '/projects')}>{copy.extra.nav.work}</Link>
            <Link href={localePath(locale, '/posts')}>{copy.extra.nav.articles}</Link>
            <Link href={localePath(locale, '/contact')}>{copy.extra.nav.contact}</Link>
          </div>
        </div>
        <div className="studio-footer__group">
          <p className="studio-footer__label">{SERVICES_GROUP_LABEL[locale]}</p>
          <div className="studio-footer__links">
            {getServices(locale).map((service) => (
              <Link key={service.slug} href={localePath(locale, servicePath(service.slug))}>
                {service.navLabel}
              </Link>
            ))}
          </div>
        </div>
        <div className="studio-footer__group">
          <p className="studio-footer__label">{copy.extra.footer.legal}</p>
          <div className="studio-footer__links">
            <Link href={localePath(locale, '/privacy')}>{copy.chrome.footer.links.privacy}</Link>
            <Link href={localePath(locale, '/accessibility')}>{copy.chrome.footer.links.accessibility}</Link>
          </div>
        </div>
        <div className="studio-footer__group">
          <p className="studio-footer__label">{copy.extra.footer.follow}</p>
          <div className="studio-footer__links">
            <a href="https://www.linkedin.com/in/isaac-feldman/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/isaaacme" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://x.com/isaaacme" target="_blank" rel="noreferrer">X</a>
          </div>
        </div>
        <div className="studio-footer__group">
          <p className="studio-footer__label">{copy.extra.footer.contact}</p>
          <p>{copy.extra.footer.location}</p>
        </div>
      </div>

      <div className="studio-footer__bottom">
        <p>© {year} Isaac Feldman</p>
        <p>{copy.extra.footer.rights}</p>
        <a href="#top">{copy.extra.footer.backToTop} <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
