import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Copy } from '@/content/copy';
import { projects } from '@/content/projects';
import { localePath, type Locale } from '@/lib/locale';
import { Spot } from './spots';

export function ProjectsIndex({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Copy;
}) {
  const pi = copy.projectsIndex;
  return (
    <>
      <section className="site-screen site-screen--dark page-hero page-hero--short">
        <Spot name="results" className="page-hero__spot" />
        <p className="page-hero__eyebrow">{pi.eyebrow}</p>
        <h1 className="page-hero__title">
          <span>{pi.t1}</span>
          <span className="page-hero__title-accent">{pi.t2}</span>
        </h1>
        <p className="page-hero__lead">{pi.lead}</p>
      </section>

      <section
        className="site-screen site-screen--white prose-section"
        aria-label={pi.listAria}
      >
        <ul className="projects-index">
          {projects.map((project, index) => {
            const localized = project[locale];
            const featured =
              project.images.find((i) => i.role === 'featured') ??
              project.images[0];
            const aspect =
              featured.width && featured.height
                ? featured.width / featured.height
                : 4 / 3;
            return (
              <li
                className="projects-index__item"
                key={project.slug}
                data-reveal
              >
                <Link
                  className="projects-index__card"
                  href={localePath(locale, `/projects/${project.slug}`)}
                >
                  <span
                    className="projects-index__media"
                    style={{ aspectRatio: String(aspect) } as CSSProperties}
                  >
                    <Image
                      className="projects-index__image"
                      src={featured.src}
                      alt={featured.alt}
                      fill
                      sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) 45vw, 30vw"
                    />
                  </span>
                  <span className="projects-index__meta">
                    <span className="projects-index__num" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="projects-index__title">
                      {localized.title}
                    </span>
                    <span className="projects-index__sub">
                      {localized.subtitle}
                    </span>
                    <span className="projects-index__read">{pi.read} →</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
