import Link from 'next/link';
import { archiveUi, type ArchiveLocale } from '@/content/archive';
import { AnalyticsTracker } from '@/site/analytics-tracker';
import { ScrollFx } from '@/site/scroll-fx';
import { SketchFilters } from '@/site/sketch';

function LiquidGlassDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }} focusable="false">
      <filter id="liquid-glass" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="7" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="5" result="warp" />
        <feDisplacementMap in="SourceGraphic" in2="warp" scale="14" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <SketchFilters />
    </svg>
  );
}

export function ArchiveHeader({ locale }: { locale: ArchiveLocale }) {
  const ui = archiveUi[locale];
  return (
    <header className="site-header archive-header">
      <LiquidGlassDefs />
      <Link className="site-header__logo" href={`/${locale}`} aria-label={`isaaac/ai — ${ui.home}`}>
        isaaac/ai <sup>©</sup>
      </Link>
      <nav className="archive-header__nav" aria-label={ui.mainNav}>
        <Link href={`/${locale}`}>{ui.home}</Link>
        <Link href={`/${locale}/resources`}>{ui.articles}</Link>
        <Link href="/contact" hrefLang="he">{ui.contact}</Link>
      </nav>
    </header>
  );
}

export function ArchiveFooter({ locale }: { locale: ArchiveLocale }) {
  const ui = archiveUi[locale];
  return (
    <footer className="archive-footer">
      <div className="archive-footer__inner">
        <div className="archive-footer__lead">
          <Link className="archive-footer__logo" href={`/${locale}`}>
            isaaac/ai <sup>©</sup>
          </Link>
          <div>
            <p className="archive-footer__title">{ui.footerTitle}</p>
            <p className="archive-footer__text">{ui.footerText}</p>
          </div>
        </div>
        <nav className="archive-footer__links" aria-label={ui.mainNav}>
          <Link href={`/${locale}`}>{ui.home}</Link>
          <Link href={`/${locale}/resources`}>{ui.articles}</Link>
          <Link href="/contact" hrefLang="he">{ui.contact}</Link>
          <Link href="/" hrefLang="he">{ui.hebrewMain}</Link>
          <Link href="/en" hrefLang="en">{ui.englishMain}</Link>
        </nav>
        <p className="archive-footer__note">{ui.contactNote}</p>
      </div>
    </footer>
  );
}

export function ArchiveShell({
  locale,
  children,
}: {
  locale: ArchiveLocale;
  children: React.ReactNode;
}) {
  const ui = archiveUi[locale];
  return (
    <>
      <a className="skip-link" href="#main">{ui.skipLink}</a>
      <ArchiveHeader locale={locale} />
      <main id="main" className="site-stage">{children}</main>
      <ScrollFx />
      <ArchiveFooter locale={locale} />
      <AnalyticsTracker />
    </>
  );
}
