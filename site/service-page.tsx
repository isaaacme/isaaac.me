import Link from 'next/link';
import { getServices, servicePath, type ServicePage } from '@/content/services';
import { localePath } from '@/lib/locale';
import { ContactModal } from './contact-modal';
import { BulletIcon, ServiceDiagram } from './service-diagrams';
import { Spot } from './spots';
import { BookingFlow } from './booking-flow';
import { StickyCta } from './sticky-cta';
import { TOOL_LOGOS } from '@/content/tool-logos';
import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import { absoluteUrl, siteUrl } from '@/lib/seo';
import { Breadcrumbs } from '@/site/breadcrumbs';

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
  const faqs = service.sections.flatMap((section) => section.faqs ?? []);
  const primaryHref = service.primaryHref ?? '/contact';
  const pageUrl = absoluteUrl(locale, servicePath(service.slug));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: service.navLabel,
        description: service.intro.join(' '),
        url: pageUrl,
        provider: {
          '@type': 'Person',
          '@id': `${siteUrl}/#person`,
          name: copy.site.personName,
          url: absoluteUrl(locale, '/'),
        },
      },
      ...(faqs.length
        ? [{
            '@type': 'FAQPage',
            '@id': `${pageUrl}#faq`,
            inLanguage: locale === 'he' ? 'he-IL' : 'en-US',
            mainEntity: faqs.map(([q, a]) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }]
        : []),
    ],
  };
  return (
    <div className="service-page-band"><article className="service-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="page-hero page-hero--short service-hero">
        <div className="service-hero__text">
          <Breadcrumbs
            locale={locale}
            currentPath={servicePath(service.slug)}
            items={[{ label: service.navLabel }]}
          />
          <h1 className="page-hero__title">{service.h1}</h1>
          {service.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="page-hero__lead">
              {paragraph}
            </p>
          ))}
          <p className="service-page__hero-cta">
            {primaryHref.startsWith('#') ? (
              <a className="btn btn--accent" href={primaryHref}>{service.primaryCta}</a>
            ) : (
              <Link className="btn btn--accent" href={localePath(locale, primaryHref)}>
                {service.primaryCta}
              </Link>
            )}
            {service.secondaryCta ? (
              <>
                {' '}
                <a className="btn btn--ghost" href={service.secondaryCta.href}>{service.secondaryCta.label}</a>
              </>
            ) : null}
          </p>
        </div>
        <div className="page-hero__spot" aria-hidden="true">
          <Spot name={service.spot} />
        </div>
      </header>

      {service.sections.map((section) => (
        <section
          key={section.heading}
          id={section.id}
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
            {section.areas ? (
              <dl
                className={`service-areas${section.areas.some((area) => area.icon) ? ' service-areas--grid' : ''}`}
                data-count={section.areas.length}
              >
                {section.areas.map((area) => (
                  <div key={area.title} className="service-areas__row">
                    <dt className="service-areas__title">
                      {area.icon ? <BulletIcon name={area.icon} /> : null}
                      <span>{area.title}</span>
                    </dt>
                    <dd className="service-areas__text">{area.text}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {section.logos ? (
              <ul className="tool-logos" aria-label={locale === 'he' ? 'חלק מהכלים שאני עובד איתם' : 'Some of the tools I work in'}>
                {TOOL_LOGOS.map((logo) => (
                  <li key={logo.slug} className="tool-logos__item">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={logo.path} />
                    </svg>
                    <span className="tool-logos__name">{logo.title}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.packages ? (
              <ul className="service-packages">
                {section.packages.map((pkg) => (
                  <li key={pkg.name} className="service-package">
                    <h3 className="service-package__name">{pkg.name}</h3>
                    <p className="service-package__price">{pkg.price}</p>
                    <p className="service-package__fit">{pkg.fit}</p>
                    <ul className="service-page__bullets service-package__points">
                      {pkg.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <a className="btn btn--ghost service-package__cta" href="#book">{pkg.cta}</a>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.booking ? <BookingFlow locale={locale} /> : null}
            {section.faqs ? (
              <div className="neta-faq__list service-faq">
                {section.faqs.map(([q, a]) => (
                  <details key={q} className="neta-faq__item">
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            ) : null}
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
    </article>
    {service.stickyCta ? (
      <StickyCta {...service.stickyCta} arrow={locale === 'he' ? '←' : '→'} />
    ) : null}
    </div>
  );
}
