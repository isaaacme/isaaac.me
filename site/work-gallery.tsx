'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';

export type GalleryItem = {
  src: string;
  alt: string;
  name: string;
  subtitle: string;
  href: string;
  aspectRatio: number;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function WorkGallery({
  items,
  ariaLabel,
  navLabel,
}: {
  items: GalleryItem[];
  ariaLabel: string;
  navLabel: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paginationVisible, setPaginationVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-gallery-card]'));
    const anchors = Array.from(section.querySelectorAll<HTMLElement>('[data-gallery-anchor]'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;

    const update = () => {
      frameId = 0;
      const sectionBounds = section.getBoundingClientRect();
      const sectionTop = sectionBounds.top + window.scrollY;
      const stickyTop = window.innerHeight * (window.innerWidth <= 760 ? 0.12 : 0.04);
      let nextActiveIndex = 0;

      const nextPaginationVisible =
        sectionBounds.top <= 1 && sectionBounds.bottom > window.innerHeight + 1;
      setPaginationVisible((current) =>
        current === nextPaginationVisible ? current : nextPaginationVisible,
      );

      const pagination = section.querySelector<HTMLElement>('.sticky-gallery__pagination');
      pagination?.style.setProperty(
        '--gallery-progress',
        String(clamp01(-sectionBounds.top / Math.max(1, sectionBounds.height - window.innerHeight))),
      );

      const anchorTops = anchors.map(
        (anchor) => anchor.getBoundingClientRect().top + window.scrollY,
      );

      anchorTops.forEach((anchorTop, index) => {
        const cardStart = Math.max(sectionTop, anchorTop) - stickyTop;
        if (window.scrollY >= cardStart - 1) nextActiveIndex = index;
      });

      if (reducedMotion.matches || window.innerWidth <= 760) {
        cards.forEach((card) => {
          card.style.removeProperty('--gallery-scale');
          card.style.removeProperty('--gallery-rotate');
        });
        setActiveIndex((current) =>
          current === nextActiveIndex ? current : nextActiveIndex,
        );
        return;
      }

      const animationDistance = 10000;

      const writes = cards.map((card, index) => {
        const anchorTop = anchorTops[index];
        if (anchorTop === undefined) return null;
        const cardStart = Math.max(sectionTop, anchorTop) - stickyTop;
        const progress = clamp01((window.scrollY - cardStart) / animationDistance);
        return {
          card,
          scale: String(1 - progress),
          rotate: `${progress * 100}deg`,
        };
      });
      writes.forEach((write) => {
        if (!write) return;
        write.card.style.setProperty('--gallery-scale', write.scale);
        write.card.style.setProperty('--gallery-rotate', write.rotate);
      });

      setActiveIndex((current) =>
        current === nextActiveIndex ? current : nextActiveIndex,
      );
    };

    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    reducedMotion.addEventListener('change', scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      reducedMotion.removeEventListener('change', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const card = section?.querySelector<HTMLElement>('[data-gallery-card]');
    if (!section || !card) return;

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      if (!window.matchMedia('(max-width: 760px)').matches) return;
      section.dataset.mobileIntro = 'true';
      observer.disconnect();
    }, { threshold: 0.2 });

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const scrollToProject = (index: number) => {
    const anchor = sectionRef.current?.querySelectorAll<HTMLElement>(
      '[data-gallery-anchor]',
    )[index];
    if (!anchor) return;
    const targetY =
      anchor.getBoundingClientRect().top +
      window.scrollY -
      window.innerHeight * (window.innerWidth <= 760 ? 0.12 : 0.04);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: targetY, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="site-screen site-screen--orange sticky-gallery"
      aria-label={ariaLabel}
    >
      <div
        className="sticky-gallery__pagination-rail"
        data-visible={paginationVisible ? 'true' : 'false'}
      >
        <nav className="sticky-gallery__pagination" aria-label={navLabel}>
          <ol>
            {items.map((item, index) => (
              <li key={item.href}>
                <button
                  type="button"
                  className="sticky-gallery__page"
                  aria-current={activeIndex === index ? 'step' : undefined}
                  onClick={() => scrollToProject(index)}
                >
                  <span className="sticky-gallery__page-line" aria-hidden="true" />
                  <span className="sticky-gallery__page-label">
                    <span className="sticky-gallery__page-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>{' '}
                    {item.name}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="sticky-gallery__stack">
        {items.map((item, index) => (
          <Fragment key={item.href}>
            <span className="sticky-gallery__anchor" data-gallery-anchor aria-hidden="true" />
            <article
              className="sticky-gallery__card"
              data-gallery-card
              style={
                {
                  zIndex: index + 1,
                  '--gallery-aspect-ratio': item.aspectRatio,
                } as CSSProperties
              }
            >
              <Link href={item.href} className="sticky-gallery__link">
                <div className="sticky-gallery__visual">
                  <Image
                    className="sticky-gallery__image"
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 760px) calc(100vw - 32px), 720px"
                  />
                </div>
                <div className="sticky-gallery__meta">
                  <p className="sticky-gallery__name">{item.name}</p>
                  <p className="sticky-gallery__subtitle">{item.subtitle}</p>
                </div>
              </Link>
            </article>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
