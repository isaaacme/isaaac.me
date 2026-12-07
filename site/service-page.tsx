import Link from 'next/link';
import { getServices, servicePath, type ServicePage } from '@/content/services';
import { localePath } from '@/lib/locale';
import { ContactModal } from './contact-modal';
import { BulletIcon, ServiceDiagram } from './service-diagrams';
import { Spot } from './spots';
import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';

export function ServicePageView({
  service,
  locale,
  copy,
}: {
  service: ServicePage;
  locale: Locale;
  copy: Copy;
}) {
  const related = getServices(locale).filter((s) => s.slug !== service.slug);
  return (
    <div className="service-page-band"><article className="service-page">
      <header className="page-hero page-hero--short service-hero">
        <div className="service-hero__text">
          <h1 className="page-hero__title">{service.h1}</h1>
          {service.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="page-hero__lead">
              {paragraph}
            </p>
          ))}
          <p className="service-page__hero-cta">
            <Link className="btn btn--accent" href={localePath(locale, '/contact')}>
              {service.primaryCta}
            </Link>
          </p>
        </div>
        <div className="page-hero__spot" aria-hidden="true">
          <Spot name={service.spot} />
        </div>
      </header>

      {service.sections.map((section) => (
        <section
          key={section.heading}
          className={`service-page__section${section.diagram ? ' service-page__section--visual' : ''}`}
          data-reveal
        >
          <div className="service-page__section-body">
            <h2 className="service-page__h2">{section.heading}</h2>
            {section.bullets ? (
              <ul className="service-page__bullets">
                {section.bullets.map((bullet, index) => (
                  <li key={bullet}>
                    {section.bulletIcons?.[index] ? <BulletIcon name={section.bulletIcons[index]} /> : null}
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.cards ? (
              <ul className="service-page__cards">
                {section.cards.map((card) => (
                  <li key={card.title} className="service-page__card">
                    <span className="service-page__card-head">
                      <BulletIcon name={card.icon} />
                      <strong className="service-page__card-title">{card.title}</strong>
                    </span>
                    <span className="service-page__card-text">{card.text}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="service-page__p">
                {paragraph}
              </p>
            ))}
            {section.link ? (
              <p className="service-page__p">
                <Link className="service-page__inline-link" href={localePath(locale, section.link.href)}>
                  {section.link.label} {locale === 'he' ? '←' : '→'}
                </Link>
              </p>
            ) : null}
          </div>
          {section.diagram ? <ServiceDiagram name={section.diagram} className="service-page__diagram" /> : null}
        </section>
      ))}

      <section className="service-page__final" data-reveal>
        <h2 className="service-page__h2">{service.finalHeading}</h2>
        <p className="service-page__p">{service.finalParagraph}</p>
        <p className="service-page__hero-cta">
          <ContactModal locale={locale} f={copy.extra.form} label={service.finalCta} variant="btn btn--accent" />
        </p>
      </section>

      <nav className="service-page__related" aria-label={service.relatedHeading} data-reveal>
        <h2 className="service-page__related-heading">{service.relatedHeading}</h2>
        <div className="service-page__related-links">
          {related.map((s) => (
            <Link key={s.slug} className="service-page__related-link" href={localePath(locale, servicePath(s.slug))}>
              <span className="service-page__related-label">{s.navLabel}</span>
              <span className="service-page__related-title">{s.title}</span>
            </Link>
          ))}
        </div>
      </nav>
    </article></div>
  );
}
