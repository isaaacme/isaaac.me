import Image from 'next/image';
import Link from 'next/link';
import { getArticles } from '@/content/articles';
import type { Copy } from '@/content/copy';
import { projects } from '@/content/projects';
import { absoluteUrl } from '@/lib/seo';
import { localePath, type Locale } from '@/lib/locale';
import { ContactModal } from './contact-modal';
import { HeroFloats } from './hero-floats';
import { HomePresentation } from './style-mode';
import { MaximalistHome } from './maximalist-home';
import { DocumentHome } from './document-home';
import { KineticIntro } from './kinetic-intro';
import { WorkGallery, type GalleryItem } from './work-gallery';

export function HomePage({ locale, copy }: { locale: Locale; copy: Copy }) {
  const home = copy.home;
  const galleryItems: GalleryItem[] = projects.map((project) => {
    const featured =
      project.images.find((i) => i.role === 'featured') ?? project.images[0];
    return {
      src: featured.src,
      alt: featured.alt,
      name: project[locale].title,
      subtitle: project[locale].subtitle,
      href: localePath(locale, `/projects/${project.slug}`),
      aspectRatio:
        featured.width && featured.height
          ? featured.width / featured.height
          : 4 / 3,
    };
  });
  const latestArticles = getArticles(locale).slice(0, 4);
  const needs = [home.needs.site, home.needs.order, home.needs.ai];
  const heroShots = projects.map((project) => {
    const image =
      project.images.find((im) => im.role === 'featured') ?? project.images[0];
    return { src: image.src, alt: '' };
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: copy.site.personName,
        alternateName: copy.site.personAltName,
        jobTitle: copy.site.personJobTitle,
        description: copy.site.entityDescription,
        url: absoluteUrl(locale, '/'),
        image: `${absoluteUrl(locale, '/').replace(/\/$/, '')}/images/isaac/portrait.webp`,
        sameAs: [
          'https://www.linkedin.com/in/isaac-feldman/',
          'https://github.com/isaaacme',
          'https://x.com/isaaacme',
        ],
      },
      {
        '@type': 'WebSite',
        name: 'isaaac/ai',
        url: absoluteUrl(locale, '/'),
        inLanguage: ['he', 'en'],
        publisher: { '@type': 'Person', name: copy.site.personName },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePresentation documentView={<DocumentHome locale={locale} copy={copy} />} maximalist={<MaximalistHome locale={locale} copy={copy} />} classic={<>
      <KineticIntro words={home.intro.words} mark="isaaac/ai" />
      <section
        className="site-screen site-screen--light hero"
        aria-label={home.hero.aria}
      >
        <div className="hero-card">
          <div className="hero-card__noise" aria-hidden="true" />

          <div className="hero-card__center">
            <div
              className="hero-card__mark hero-in hero-in--mark"
              aria-hidden="true"
            >
              <Image
                className="hero-card__portrait"
                src="/images/isaac/portrait.webp"
                alt=""
                width={104}
                height={104}
                preload
              />
              isaaac/ai
            </div>
            <h1 className="hero-title hero-in hero-in--title">
              {home.hero.title1}
            </h1>
            <p className="hero-description hero-in hero-in--desc">
              {home.hero.lead}
            </p>
            <div className="hero-cta hero-in hero-in--cta">
              <ContactModal
                locale={locale}
                f={copy.extra.form}
                label={home.hero.cta}
              />
              <Link className="btn btn--ghost" href="#work">
                {home.hero.secondary}
              </Link>
            </div>
          </div>

          <HeroFloats floats={home.hero.floats} shots={heroShots} />
        </div>
      </section>

      <section className="site-section needs" aria-labelledby="needs-title">
        <h2 className="section-eyebrow" id="needs-title" data-reveal>
          {home.needs.label}
        </h2>
        <div className="needs__grid">
          {needs.map((item) => (
            <article className="needs__card" key={item.title} data-reveal>
              <h3 className="needs__card-title">{item.title}</h3>
              <p className="needs__card-text">{item.text}</p>
              <p className="needs__card-example">{item.example}</p>
            </article>
          ))}
        </div>
      </section>

      <WorkGallery
        items={galleryItems}
        ariaLabel={home.works.label}
        navLabel={home.works.label}
      />

      <section className="site-section process" aria-labelledby="process-title">
        <h2 className="section-eyebrow" id="process-title" data-reveal>
          {home.process.label}
        </h2>
        <ol className="process__list">
          {home.process.steps.map((step, index) => (
            <li className="process__step" key={step.title} data-reveal>
              <span className="process__step-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="process__step-title">{step.title}</h3>
              <p className="process__step-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="site-section articles-teaser"
        aria-labelledby="articles-title"
      >
        <div className="articles-teaser__head">
          <h2 className="section-eyebrow" id="articles-title" data-reveal>
            {copy.extra.nav.articles}
          </h2>
          <Link
            className="articles-teaser__all"
            href={localePath(locale, '/posts')}
          >
            {copy.extra.articlesPage.back} ←
          </Link>
        </div>
        <ul className="article-list">
          {latestArticles.map((article) => (
            <li className="article-list__item" key={article.slug} data-reveal>
              <Link href={localePath(locale, `/posts/${article.slug}`)}>
                <span className="article-list__kind">{article.kind}</span>
                <span className="article-list__title">{article.title}</span>
                <span className="article-list__date">{article.date}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="site-section final-cta"
        aria-labelledby="final-cta-title"
      >
        <h2 className="final-cta__title" id="final-cta-title" data-reveal>
          {home.finalCta.title}
        </h2>
        <p className="final-cta__text" data-reveal>
          {home.finalCta.text}
        </p>
        <ContactModal
          locale={locale}
          f={copy.extra.form}
          label={home.finalCta.cta}
        />
      </section>
      </>} />
    </>
  );
}
