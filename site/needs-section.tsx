'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import Link from 'next/link';
import { ContactModal } from './contact-modal';
import { NeedsDiagram, type DiagramType } from './needs-diagram';
import { Ink, Wash, blob, line } from './sketch';

const TYPES: DiagramType[] = ['site', 'flow', 'ai'];

const SERVICE_LINKS = [
  { label: 'לפרטים על עיצוב ובניית אתרים', href: '/services/websites' },
  { label: 'לפרטים על אוטומציה לעסק', href: '/services/automation' },
  { label: 'לפרטים על הדרכה והטמעת AI', href: '/services/ai-training' },
];

const CYCLE_MS = 6500;

function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function NeedsSection({ locale, copy }: { locale: Locale; copy: Copy }) {
  const items = copy.home.needs.items;
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const compact = useMedia('(max-width: 960px)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const autoplay = inView && !manual && !compact && !reduced;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!compact) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(Number((hit.target as HTMLElement).dataset.index));
      },
      { rootMargin: '-55% 0px -40% 0px' },
    );
    cardRefs.current.forEach((card) => card && observer.observe(card));
    return () => observer.disconnect();
  }, [compact]);

  const choose = (index: number) => {
    setManual(true);
    setActive(index);
  };

  return (
    <section
      ref={sectionRef}
      className="site-section needs"
      aria-labelledby="needs-title"
      data-autoplay={autoplay ? 'on' : 'off'}
      style={{ '--cycle': `${CYCLE_MS}ms` } as CSSProperties}
    >
      <h2 className="section-eyebrow" id="needs-title">
        {copy.home.needs.label}
      </h2>

      <div className="needs__split">
        <div className="needs__cards">
          {items.map((item, index) => {
            const isActive = active === index;
            return (
              <div
                key={item.problem}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                data-index={index}
                className={`needs__card${isActive ? ' is-active' : ''}`}
                onMouseEnter={() => !compact && setActive(index)}
              >
                <h3 className="needs__problem">
                  <button
                    type="button"
                    className="needs__trigger"
                    aria-pressed={isActive}
                    aria-controls="needs-stage"
                    onClick={() => choose(index)}
                    onFocus={() => setActive(index)}
                  >
                    <span className="needs__num" aria-hidden="true">
                      <svg className="sk" viewBox="0 0 48 48">
                        <Wash d={blob(24, 25, 19, 18, index + 3)} />
                      </svg>
                      <span>{index + 1}</span>
                    </span>
                    <span className="needs__problem-text">
                      {item.problem}
                      <svg className="sk needs__underline" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                        <Ink d={line(4, 7, 296, 6, index + 7)} w={3} />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="needs__body">
                  <p className="needs__solution">{item.solution}</p>
                  <p className="needs__text">{item.text}</p>
                  <div className="needs__foot">
                    <span className="needs__example">{item.example}</span>
                    <ContactModal locale={locale} f={copy.extra.form} label={copy.chrome.cta} variant="needs__cta" />
                  </div>
                  {locale === 'he' ? (
                    <Link className="needs__service-link" href={SERVICE_LINKS[index].href}>
                      {SERVICE_LINKS[index].label} ←
                    </Link>
                  ) : null}
                </div>
                {isActive && autoplay ? (
                  <span
                    key={`progress-${index}`}
                    className="needs__progress"
                    aria-hidden="true"
                    onAnimationEnd={() => setActive((index + 1) % items.length)}
                  />
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="needs__stage" id="needs-stage">
          <NeedsDiagram active={TYPES[active]} labels={items.map((item) => item.illustration)} />
        </div>
      </div>
    </section>
  );
}
