import Link from 'next/link';
import {
  EDUCATION_CONFIG,
  PATH_PRICES,
  balanceAfterFirstLesson,
  formatIls,
  getEducationCopy,
  getEducationPath,
  type SubjectHub,
} from '@/content/education';
import { localePath } from '@/lib/locale';
import { EducationConversion, EducationCtaBand, EducationRequestButton } from './education-conversion';
import { getEducationOfferCopy } from '@/content/education-offer';
import { EduHero } from './edu-hero';
import { SketchCheck, gear, circle, line } from './sketch';

const gearPath = gear(24, 24, 15, 8, 4.5, 5);
const gearHub = circle(24, 24, 5.5, 5.5, 8, 0);
const titleUnderline = line(4, 6, 116, 6, 9);
import { BulletIcon } from './service-diagrams';
import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import { absoluteUrl, siteUrl } from '@/lib/seo';

export function SubjectHubPage({
  hub,
  locale,
  copy,
}: {
  hub: SubjectHub;
  locale: Locale;
  copy: Copy;
}) {
  const edu = getEducationCopy(locale);
  const path = getEducationPath(hub.pathId, locale);
  const ui = edu.ui;
  const offer = getEducationOfferCopy(locale);
  const sample = offer.samples[hub.pathId];
  const firstSessionCopy = offer.firstSession.byPath?.[hub.pathId] ?? offer.firstSession;
  const faqs = [...hub.faqs, ...offer.offerFaqs];
  const conversionPaths = (['research', 'business', 'marketing', 'web-development'] as const).map((id) => ({
    id,
    label: edu.paths[id].cardTitle.split('|')[0].trim(),
  }));
  const price = formatIls(PATH_PRICES[hub.pathId], locale);
  const firstLesson = formatIls(EDUCATION_CONFIG.firstLessonIls, locale);
  const bandLines = [
    offer.heroOffer(price, firstLesson),
    ...(EDUCATION_CONFIG.introCreditEnabled ? [offer.creditShort] : []),
  ];
  const balance = formatIls(balanceAfterFirstLesson(hub.pathId), locale);
  const arrow = locale === 'he' ? '←' : '→';
  const hubSiblings = edu.hubs.filter((sibling) => sibling.slug !== hub.slug);
  const pageUrl = absoluteUrl(locale, `/services/${hub.slug}`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: hub.navLabel,
        description: hub.hero.join(' '),
        url: pageUrl,
        provider: {
          '@type': 'Person',
          '@id': `${siteUrl}/#person`,
          name: copy.site.personName,
          url: absoluteUrl(locale, '/'),
        },
      },
      {
        '@type': 'Course',
        '@id': `${pageUrl}#course`,
        name: path.cardTitle,
        description: path.learnWhat.join(' '),
        provider: {
          '@type': 'Person',
          '@id': `${siteUrl}/#person`,
          name: copy.site.personName,
          url: absoluteUrl(locale, '/'),
        },
        inLanguage: locale === 'he' ? 'he-IL' : 'en-US',
        offers: {
          '@type': 'Offer',
          price: PATH_PRICES[hub.pathId],
          priceCurrency: 'ILS',
          availability: 'https://schema.org/InStock',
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
    <div className="service-page-band"><article className="service-page hub-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EduHero
        h1={hub.h1}
        h1Accent={hub.h1Accent}
        lead={hub.hero}
        facts={ui.heroFacts}
        notes={ui.heroNotes}
        portraitAlt={ui.portraitAlt}
        primaryAction={<EducationRequestButton pathId={hub.pathId} placement="hero" label={path.ctaStart} />}
        offer={[
          offer.heroOffer(price, firstLesson),
          ...(EDUCATION_CONFIG.introCreditEnabled ? [offer.creditShort] : []),
        ]}
        secondaryCta={hub.secondaryCta}
        locale={locale}
      />

      <section id="use-cases" className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{hub.useCasesHeading}</h2>
          {hub.useCasesIntro ? <p className="service-page__p">{hub.useCasesIntro}</p> : null}
          <ul className="hub-strip">
            {hub.situations.map((entry) => (
              <li key={entry.situation} className="hub-card">
                <h3 className="hub-card__title">
                  {entry.situation}
                  <svg className="hub-card__underline" viewBox="0 0 120 12" aria-hidden="true">
                    <path d={titleUnderline} pathLength={1} />
                  </svg>
                </h3>
                <div className="hub-card__zone hub-card__zone--ai">
                  <span className="hub-card__label">
                    <svg className="sk sk--icon hub-card__icon" viewBox="0 0 48 48" aria-hidden="true">
                      <path className="sk-ink" d={gearPath} pathLength={1} style={{ strokeWidth: 3.4 }} />
                      <path className="sk-ink" d={gearHub} pathLength={1} style={{ strokeWidth: 3 }} />
                    </svg>
                    {ui.aiWorkflowLabel}
                  </span>
                  <p className="hub-card__text">{entry.aiWorkflow}</p>
                </div>
                <div className="hub-card__zone hub-card__zone--human">
                  <span className="hub-card__label">
                    <SketchCheck className="hub-card__icon" />
                    {ui.humanLabel}
                  </span>
                  <p className="hub-card__text">{entry.humanResponsibility}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {hub.why ? (
        <section className="service-page__section" data-reveal>
          <div className="service-page__section-body">
            <h2 className="service-page__h2">{hub.why.heading}</h2>
            {hub.why.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="service-page__p">{paragraph}</p>
            ))}
          </div>
        </section>
      ) : null}

      <section id="sample" className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{sample.heading ?? offer.sampleHeading}</h2>
          <p className="hub-sample__label">{offer.sampleLabel}</p>
          {sample.scenario ? (
            <div className="hub-sample__scenario">
              <h3 className="hub-sample__artifact-title">{sample.scenario.title}</h3>
              <p className="service-page__p">{sample.scenario.text}</p>
            </div>
          ) : null}
          <div className="hub-sample">
            {sample.table ? (
              <div className="hub-sample__table-wrap">
                <table className="hub-sample__table">
                  <caption>{sample.table.caption}</caption>
                  <thead>
                    <tr>{sample.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
                  </thead>
                  <tbody>
                    {sample.table.rows.map(([label, ...cells]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        {cells.map((cell) => <td key={cell}>{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="hub-sample__compare">
                <p className="hub-sample__before"><strong>{offer.beforeLabel}:</strong> {sample.before}</p>
                <p className="hub-sample__after"><strong>{offer.afterLabel}:</strong> {sample.after}</p>
              </div>
            )}
            <div className="hub-sample__artifact">
              <h3 className="hub-sample__artifact-title">{sample.artifactHeading}</h3>
              <ul>
                {sample.artifact.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          <EducationCtaBand title={offer.bandTitle} lines={[offer.firstSession.points(firstLesson).join(' · ')]} pathId={hub.pathId} placement="sample" label={path.ctaStart} />
        </div>
      </section>

      <section className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{hub.proofHeading}</h2>
          {hub.proofNote ? <p className="service-page__p hub-proof__note">{hub.proofNote}</p> : null}
          <ul className="hub-proof__links">
            {hub.proofLinks.map((link) => (
              <li key={link.href}>
                <Link className="service-page__inline-link" href={localePath(locale, link.href)}>
                  {link.label} {arrow}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="first-session" className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <div className="hub-explorer hub-trial">
            <h2 className="service-page__h2">{offer.firstSession.heading}</h2>
            <p className="service-page__p">{firstSessionCopy.text}</p>
            <ul className="service-page__bullets">
              {offer.firstSession.points(firstLesson).map((point) => (
                <li key={point}><span>{point}</span></li>
              ))}
            </ul>
            <p className="service-page__p hub-trial__note">{firstSessionCopy.realistic}</p>
            {EDUCATION_CONFIG.introCreditEnabled ? <p className="service-page__p hub-trial__note">{offer.creditShort}</p> : null}
            <p className="service-page__hero-cta">
              <EducationRequestButton pathId={hub.pathId} placement="trial" label={path.ctaStart} />
            </p>
          </div>
        </div>
      </section>

      <section id="education" className="service-page__section hub-education" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{path.cardTitle}</h2>
          {path.learnWhat.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="service-page__p">{paragraph}</p>
          ))}
          <dl className="hub-education__facts">
            <div className="hub-education__fact">
              <dt>{ui.forWhomLabel}</dt>
              <dd>{path.forWhom}</dd>
            </div>
            <div className="hub-education__fact">
              <dt>{ui.deliverableLabel}</dt>
              <dd>{path.deliverable}</dd>
            </div>
          </dl>

          <div className="hub-pricing">
            <p className="hub-pricing__line">
              <strong>{ui.priceLabel}: {price}</strong>
              {' · '}
              {ui.lessonsCountLabel}
              {' · '}
              {ui.firstLessonLabel}: {firstLesson}
            </p>
            {EDUCATION_CONFIG.introCreditEnabled ? (
              <>
                <p className="hub-pricing__note">{ui.creditNote}</p>
                <p className="hub-pricing__note">{ui.balanceNote(balance)}</p>
              </>
            ) : null}
          </div>

          <h3 className="hub-education__lessons-heading">{ui.lessonsHeading}</h3>
          <ol className="hub-curriculum">
            {path.lessons.map((lesson, index) => (
              <li key={lesson.title} className="hub-curriculum__item">
                <span className="hub-curriculum__number" aria-hidden="true">{index + 1}</span>
                <div className="hub-curriculum__body">
                  <h4 className="hub-curriculum__title">
                    <span className="visually-hidden">{ui.lessonLabel} {index + 1}: </span>
                    {lesson.title}
                  </h4>
                  <p className="hub-curriculum__text">{lesson.description}</p>
                  <p className="hub-curriculum__outcome"><strong>{ui.outcomeLabel}:</strong> {lesson.outcome}</p>
                </div>
              </li>
            ))}
          </ol>

          <EducationCtaBand title={offer.bandTitle} lines={bandLines} pathId={hub.pathId} placement="pricing" label={path.ctaStart} />
        </div>
      </section>

      <section className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{hub.faqHeading}</h2>
          <div className="neta-faq__list service-faq">
            {faqs.map(([q, a]) => (
              <details key={q} className="neta-faq__item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="service-page__final edu-final" data-reveal>
        <h2 className="service-page__h2">{hub.finalHeading}</h2>
        <p className="service-page__p">{hub.finalParagraph}</p>
        <p className="service-page__hero-cta">
          <EducationRequestButton pathId={hub.pathId} placement="final" label={path.ctaStart} className="btn edu-cta edu-cta--invert" />
        </p>
      </section>

      <section className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <div className="hub-explorer">
            <h2 className="service-page__h2">{hub.explorer.heading}</h2>
            {hub.explorer.text ? <p className="service-page__p">{hub.explorer.text}</p> : null}
            {hub.explorer.items ? (
              <ul className="service-page__bullets hub-explorer__items">
                {hub.explorer.items.map((item) => (
                  <li key={item}><span>{item}</span></li>
                ))}
              </ul>
            ) : null}
            <p className="service-page__hero-cta">
              {hub.explorer.href.startsWith('#') ? (
                <a className="btn btn--accent" href={hub.explorer.href}>{hub.explorer.ctaLabel} {arrow}</a>
              ) : (
                <Link className="btn btn--accent" href={localePath(locale, hub.explorer.href)}>
                  {hub.explorer.ctaLabel} {arrow}
                </Link>
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="service-page__section" data-reveal>
        <div className="service-page__section-body">
          <h2 className="service-page__h2">{hub.routesHeading}</h2>
          <ul className="service-page__cards hub-routes">
            {hub.routes.map((route) => (
              <li key={route.title} className="service-page__card hub-route">
                <span className="service-page__card-head">
                  <BulletIcon name={route.icon} />
                  <strong className="service-page__card-title">{route.title}</strong>
                </span>
                <span className="service-page__card-text">{route.text}</span>
                {route.href.startsWith('#') ? (
                  <a className="hub-route__link" href={route.href}>{route.ctaLabel} {arrow}</a>
                ) : (
                  <Link className="hub-route__link" href={localePath(locale, route.href)}>
                    {route.ctaLabel} {arrow}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav className="service-page__related" aria-label={edu.overview.relatedHeading} data-reveal>
        <h2 className="service-page__related-heading">{edu.overview.relatedHeading}</h2>
        <div className="service-page__related-links">
          {hubSiblings.map((sibling) => (
            <Link key={sibling.slug} className="service-page__related-link" href={localePath(locale, `/services/${sibling.slug}`)}>
              <span className="service-page__related-label">{sibling.navLabel}</span>
              <span className="service-page__related-title">{sibling.title}</span>
            </Link>
          ))}
          <Link className="service-page__related-link" href={localePath(locale, '/services/ai-training')}>
            <span className="service-page__related-label">{edu.overview.kicker}</span>
            <span className="service-page__related-title">{edu.overview.h1}</span>
          </Link>
        </div>
      </nav>
      <EducationConversion locale={locale} pathId={hub.pathId} paths={conversionPaths} planHref="#education" />
    </article>
    </div>
  );
}
