import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { rect, line } from './sketch';
import { localePath, type Locale } from '@/lib/locale';

type EduHeroCta = { label: string; href: string };

export function EduHero({
  h1,
  h1Accent,
  lead,
  facts,
  notes,
  portraitAlt,
  primaryCta,
  primaryAction,
  secondaryCta,
  offer,
  locale,
}: {
  h1: string;
  h1Accent: string;
  lead: string[];
  facts: string[];
  notes: [string, string, string];
  portraitAlt: string;
  primaryCta?: EduHeroCta;
  /** Rendered instead of `primaryCta`, e.g. a dialog trigger. */
  primaryAction?: ReactNode;
  secondaryCta: EduHeroCta;
  /** Price and terms shown right under the buttons. */
  offer?: string[];
  locale: Locale;
}) {
  const accentIndex = h1.indexOf(h1Accent);
  const titleBefore = (accentIndex >= 0 ? h1.slice(0, accentIndex) : h1).replace(/\s*([—–-])\s*$/, ' ');
  const titleAccent = accentIndex >= 0 ? h1Accent : '';
  const titleAfter = accentIndex >= 0 ? h1.slice(accentIndex + h1Accent.length) : '';

  const frame = rect(-7, -7, 314, 414, 3);
  const connectorOne = line(34, 92, 86, 208, 7);

  const renderCta = (cta: EduHeroCta, className: string) =>
    cta.href.startsWith('#') ? (
      <a className={className} href={cta.href}>{cta.label}</a>
    ) : (
      <Link className={className} href={localePath(locale, cta.href)}>{cta.label}</Link>
    );

  return (
    <header className="edu-hero">
      <div className="edu-hero__text">
        <h1 className="edu-hero__title">
          {titleBefore}
          {titleAccent ? <span className="edu-hero__title-accent">{titleAccent}</span> : null}
          {titleAfter}
        </h1>
        {lead.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="edu-hero__lead">{paragraph}</p>
        ))}
        <p className="edu-hero__ctas">
          {primaryAction ?? (primaryCta ? renderCta(primaryCta, 'btn btn--accent') : null)}
          {renderCta(secondaryCta, 'btn btn--ghost')}
        </p>
        {offer?.length ? (
          <div className="edu-hero__offer">
            {offer.map((line, index) => (
              <p key={line} className={index === 0 ? 'edu-hero__offer-price' : 'edu-hero__offer-note'}>{line}</p>
            ))}
          </div>
        ) : null}
        <ul className="edu-hero__facts">
          {facts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
      </div>
      <figure className="edu-hero__figure">
        <div className="edu-hero__photo">
          <Image
            src="/images/isaac/portrait.webp"
            alt={portraitAlt}
            width={450}
            height={600}
            preload
            sizes="(min-width: 900px) 38vw, 70vw"
          />
        </div>
        <svg
          className="edu-hero__ink"
          viewBox="0 0 300 400"
          aria-hidden="true"
        >
          <path className="edu-hero__stroke edu-hero__stroke--frame" d={frame} pathLength={1} />
          <path className="edu-hero__stroke edu-hero__stroke--link" d={connectorOne} pathLength={1} />
        </svg>
        <figcaption className="edu-hero__note edu-hero__note--one">{notes[0]}</figcaption>
        <span className="edu-hero__note edu-hero__note--two" aria-hidden="true">{notes[1]}</span>
        <span className="edu-hero__note edu-hero__note--three" aria-hidden="true">{notes[2]}</span>
      </figure>
    </header>
  );
}
