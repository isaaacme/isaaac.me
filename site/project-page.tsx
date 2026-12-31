import Image from 'next/image';
import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { getProject, projects } from '@/content/projects';
import { localePath, type Locale } from '@/lib/locale';
import { Breadcrumbs } from '@/site/breadcrumbs';

export function ProjectPage({
  locale,
  copy,
  slug,
}: {
  locale: Locale;
  copy: Copy;
  slug: string;
}) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  const project = getProject(slug)!;
  const localized = project[locale];
  const next = projects[(index + 1) % projects.length];
  const preview = next.images.find((image) => image.role === 'featured') ?? next.images[0];
  const featured =
    project.images.find((i) => i.role === 'featured') ?? project.images[0];
  const gallery = project.images.filter((i) => i !== featured);
  const p = copy.extra.projectPage;

  return (
    <>
      <section className="site-screen site-screen--dark project-hero">
        <div className="project-hero__rail">
          <Breadcrumbs
            locale={locale}
            currentPath={`/projects/${slug}`}
            items={[
              { label: copy.chrome.nav.work, path: '/projects' },
              { label: localized.title },
            ]}
          />
          <span>
            {copy.project.index.replace(
              '{number}',
              String(index + 1).padStart(2, '0'),
            )}
          </span>
        </div>
        <h1 className="page-hero__title">{localized.title}</h1>
        <figure className="project-featured">
          <Image
            src={featured.src}
            alt={featured.alt}
            width={featured.width ?? 1600}
            height={featured.height ?? 900}
            sizes="(max-width: 760px) 100vw, 56vw"
            preload
          />
        </figure>
        <div className="project-hero__details">
          <p className="page-hero__lead">{localized.subtitle}</p>
          {localized.services.length > 0 && (
            <ul className="project-hero__services">
              {localized.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          )}
          {project.links[0] && (
            <a
              className="btn btn--ghost"
              href={project.links[0]}
              target="_blank"
              rel="noreferrer"
            >
              {p.visit} ↗
            </a>
          )}
        </div>
      </section>

      <section className="project-body">
        <div className="prose">
          <p className="project-description">{localized.description}</p>
          {project.he.services.includes('פיתוח אתרי אינטרנט') && (
            <p className="project-service-link">
              <Link href={localePath(locale, '/services/websites')}>
                {locale === 'he'
                  ? 'לפרטים על שירות עיצוב ובניית אתרים'
                  : 'More on the website design & development service'}{' '}
                {locale === 'he' ? '←' : '→'}
              </Link>
            </p>
          )}
        </div>

        {gallery.length > 0 && (
          <div
            className="project-gallery"
            aria-label={copy.project.gallery.replace(
              '{title}',
              localized.title,
            )}
          >
            {gallery.map((image) => (
              <figure key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width ?? 1200}
                  height={image.height ?? 800}
                />
              </figure>
            ))}
          </div>
        )}
      </section>

      <nav className="project-next" aria-label={p.next}>
        <Link href={localePath(locale, `/projects/${next.slug}`)}>
          <span className="project-next__copy">
            <span className="project-next__label">{p.next}</span>
            <span className="project-next__title">{next[locale].title}</span>
          </span>
          {preview && (
            <span className="project-next__print">
              <Image src={preview.src} alt="" fill sizes="(max-width: 760px) 80vw, 28vw" />
            </span>
          )}
          <svg className="project-next__arrow" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M6 24h35M25 8l16 16-16 16" stroke="currentColor" strokeWidth="3" />
          </svg>
        </Link>
      </nav>
    </>
  );
}
