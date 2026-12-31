import Link from 'next/link';
import {
  PATH_PRICES,
  PATH_HUB_SLUGS,
  formatIls,
  getEducationCopy,
  type PathId,
} from '@/content/education';
import { localePath } from '@/lib/locale';
import { EduHero } from './edu-hero';
import { FirstLessonBlock } from './first-lesson-block';
import { EducationConversion, EducationCtaBand, EducationRequestButton } from './education-conversion';
import { getEducationOfferCopy } from '@/content/education-offer';
import { EDUCATION_CONFIG } from '@/content/education';
import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import { absoluteUrl, siteUrl } from '@/lib/seo';

const PATH_ORDER: PathId[] = ['research', 'business', 'marketing', 'web-development'];

export function EducationOverview({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Copy;
}) {
  const edu = getEducationCopy(locale);
  const overview = edu.overview;
  const ui = edu.ui;
  const offer = getEducationOfferCopy(locale);
  const prices = PATH_ORDER.map((id) => PATH_PRICES[id]);
  const conversionPaths = PATH_ORDER.map((id) => ({ id, label: edu.paths[id].cardTitle.split('|')[0].trim() }));
  const arrow = locale === 'he' ? '←' : '→';
  const pageUrl = absoluteUrl(locale, '/services/ai-training');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: overview.kicker,
        description: overview.hero.join(' '),
        url: pageUrl,
        provider: {
          '@type': 'Person',
          '@id': `${siteUrl}/#person`,
          name: copy.site.personName,
          url: absoluteUrl(locale, '/'),
        },
      },
      ...(overview.faqs.length
        ? [{
            '@type': 'FAQPage',
            '@id': `${pageUrl}#faq`,
            inLanguage: locale === 'he' ? 'he-IL' : 'en-US',
            mainEntity: overview.faqs.map(([q, a]) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }]
        : []),
    ],
  };

  const firstLessonOptions = PATH_ORDER.map((pathId) => ({
    id: pathId,
    label: edu.paths[pathId].cardTitle.split('|')[0].trim(),
    message:
      locale === 'he'
        ? `מעוניין/ת במפגש ראשון במסלול ${edu.paths[pathId].cardTitle.split('|')[0].trim()}`
        : `Interested in a first lesson in the ${edu.paths[pathId].cardTitle.split('|')[0].trim()} path`,
  }));

  return (
    <div className="service-page-band"><article className="service-page hub-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EduHero
        h1={overview.h1}
        h1Accent={overview.h1Accent}
        lead={overview.hero}
        facts={edu.ui.heroFacts}
        notes={edu.ui.heroNotes}
        portraitAlt={edu.ui.portraitAlt}
        primaryAction={<EducationRequestButton pathId="unsure" placement="hero" label={overview.primaryCta} />}
        offer={[
          offer.overviewOffer(
            formatIls(Math.min(...prices), locale),
            formatIls(Math.max(...prices), locale),
            formatIls(EDUCATION_CONFIG.firstLessonIls, locale),
          ),
          ...(EDUCATION_CONFIG.introCreditEnabled ? [offer.creditShort] : []),
        ]}
        secondaryCta={overview.secondaryCta}
        locale={locale}
      />

      <section id="paths" className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{overview.pathsHeading}</h2>
          <ul className="hub-paths">
            {PATH_ORDER.map((pathId) => {
              const path = edu.paths[pathId];
              const href = localePath(locale, `/services/${PATH_HUB_SLUGS[pathId]}#education`);
              return (
                <li key={pathId} className="hub-path">
                  <h3 className="hub-path__title">{path.cardTitle}</h3>
                  <p className="hub-path__promise">{path.cardPromise}</p>
                  <p className="hub-path__audience">{path.cardAudience}</p>
                  <ul className="service-page__bullets hub-path__outcomes">
                    {path.cardOutcomes.map((outcome) => (
                      <li key={outcome}><span>{outcome}</span></li>
                    ))}
                  </ul>
                  <p className="hub-path__meta">
                    <strong>{ui.lessonsCountLabel}</strong>
                    {' · '}
                    {formatIls(PATH_PRICES[pathId], locale)}
                  </p>
                  <div className="hub-path__actions">
                    <EducationRequestButton pathId={pathId} placement="overview" label={offer.cardCta} className="btn btn--accent edu-cta edu-cta--sm" />
                    <Link className="btn btn--ghost hub-path__cta" href={href}>
                      {ui.viewPlanCta} {arrow}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{overview.howItWorksHeading}</h2>
          <ol className="hub-steps">
            {overview.howItWorksSteps.map((step, index) => (
              <li key={step.title} className="hub-step">
                <span className="hub-step__number" aria-hidden="true">{index + 1}</span>
                <div>
                  <h3 className="hub-step__title">{step.title}</h3>
                  <p className="service-page__p">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="first-lesson" className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <div className="hub-explorer">
            <h2 className="service-page__h2">{overview.firstLessonHeading}</h2>
            {overview.firstLessonText.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="service-page__p">{paragraph}</p>
            ))}
            <FirstLessonBlock
              locale={locale}
              selectorLabel={overview.pathSelectorLabel}
              unsureLabel={overview.unsureLabel}
              ctaLabel={overview.firstLessonCta}
              options={firstLessonOptions}
            />
          </div>
        </div>
      </section>

      <section className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{overview.academia.heading}</h2>
          <ul className="service-page__bullets">
            {overview.academia.bullets.map((bullet) => (
              <li key={bullet}><span>{bullet}</span></li>
            ))}
          </ul>
          {overview.academia.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="service-page__p">{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{overview.faqHeading}</h2>
          <div className="neta-faq__list service-faq">
            {overview.faqs.map(([q, a]) => (
              <details key={q} className="neta-faq__item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <EducationCtaBand
            title={offer.bandTitle}
            lines={[
              offer.overviewOffer(
                formatIls(Math.min(...prices), locale),
                formatIls(Math.max(...prices), locale),
                formatIls(EDUCATION_CONFIG.firstLessonIls, locale),
              ),
              ...(EDUCATION_CONFIG.introCreditEnabled ? [offer.creditShort] : []),
            ]}
            pathId="unsure"
            placement="final"
            label={overview.primaryCta}
          />
        </div>
      </section>

      <section className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{overview.implementationHeading}</h2>
          <p className="service-page__p">{overview.implementationText}</p>
          <ul className="hub-proof__links">
            {overview.implementationLinks.map((link) => (
              <li key={link.href}>
                <Link className="service-page__inline-link" href={localePath(locale, link.href)}>
                  {link.label} {arrow}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav className="service-page__related" aria-label={overview.relatedHeading} data-reveal>
        <h2 className="service-page__related-heading">{overview.relatedHeading}</h2>
        <div className="service-page__related-links">
          {edu.hubs.map((hub) => (
            <Link key={hub.slug} className="service-page__related-link" href={localePath(locale, `/services/${hub.slug}`)}>
              <span className="service-page__related-label">{hub.navLabel}</span>
              <span className="service-page__related-title">{hub.title}</span>
            </Link>
          ))}
        </div>
      </nav>
      <EducationConversion locale={locale} pathId={null} paths={conversionPaths} planHref="#paths" />
    </article>
    </div>
  );
}
