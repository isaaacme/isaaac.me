import Image from 'next/image';
import Link from 'next/link';
import { getArticles } from '@/content/articles';
import type { Copy } from '@/content/copy';
import { projects } from '@/content/projects';
import { localePath, type Locale } from '@/lib/locale';
import { ContactModal } from './contact-modal';
import { RibbonMarquee } from './ribbon-marquee';

function Arrow({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M8 40 40 8M8 8h32v32" stroke="currentColor" strokeWidth="3" /></svg>;
}

export function MaximalistHome({ locale, copy }: { locale: Locale; copy: Copy }) {
  const home = copy.home;
  const needs = [home.needs.site, home.needs.order, home.needs.ai];
  const articles = getArticles(locale).slice(0, 4);
  const shots = projects.slice(0, 3).map((project) => ({
    project,
    image: project.images.find((image) => image.role === 'featured') ?? project.images[0],
  }));

  return (
    <div className="max-home">
      <section className="max-cover" aria-label={home.hero.aria}>
        <div className="max-cover__layout">
          <div className="max-cover__copy">
            <h1>{home.hero.title1}</h1>
            <div className="max-cover__intro">
              <p>{home.hero.lead}</p>
              <div className="max-cover__actions">
                <ContactModal locale={locale} f={copy.extra.form} label={home.hero.cta} variant="max-action" />
                <a className="max-cover__work-link" href="#work">{home.hero.secondary}<Arrow /></a>
              </div>
            </div>
          </div>
          <div className="max-collage">
            <div className="max-collage__type" aria-hidden="true">{home.intro.words[2]}</div>
            <figure className="max-collage__portrait">
              <Image src="/images/isaac/portrait.webp" alt={home.hero.portraitAlt} width={480} height={480} sizes="(max-width: 760px) 45vw, 320px" />
              <figcaption>Isaac Feldman / isaaac/ai</figcaption>
            </figure>
            {shots.slice(0, 2).map(({ project, image }, index) => (
              <Link key={project.slug} className={`max-collage__print max-collage__print--${index + 1}`} href={localePath(locale, `/projects/${project.slug}`)} aria-label={project[locale].title}>
                <Image src={image.src} alt={image.alt} width={600} height={400} sizes="(max-width: 760px) 50vw, 340px" />
                <span>{project[locale].title}<Arrow /></span>
              </Link>
            ))}
            <span className="max-collage__stamp">{home.intro.words[0]}<br />{home.intro.words[1]}</span>
            <span className="max-collage__tape" aria-hidden="true">DESIGN / BUILD / REPEAT</span>
          </div>
        </div>
        <RibbonMarquee hebrew={locale === 'he'}>
          <span dir={locale === 'he' ? 'rtl' : 'ltr'}>{home.intro.words.join(' / ')}<Arrow /></span>
        </RibbonMarquee>
      </section>

      <section className="max-work" id="work" aria-labelledby="max-work-title">
        <div className="max-section-head"><h2 id="max-work-title">{home.works.label}</h2><Link href={localePath(locale, '/projects')}>{home.works.all}<Arrow /></Link></div>
        <div className="max-work__wall">
          {projects.map((project, index) => {
            const image = project.images.find((image) => image.role === 'featured') ?? project.images[0];
            return (
              <article className={`max-project max-project--${index % 4}`} key={project.slug}>
                <Link href={localePath(locale, `/projects/${project.slug}`)}>
                  <div className="max-project__image"><Image src={image.src} alt={image.alt} width={image.width ?? 1200} height={image.height ?? 900} sizes="(max-width: 760px) 90vw, 55vw" /></div>
                  <div className="max-project__title"><h3>{project[locale].title}</h3><Arrow /></div>
                  <p>{project[locale].subtitle}</p>
                  <span className="max-project__tag">{project[locale].services.join(' / ')}</span>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="max-services" aria-labelledby="max-services-title">
        <h2 id="max-services-title">{home.needs.label}</h2>
        {needs.map((item, index) => (
          <article className="max-service" key={item.title}>
            <div className="max-service__word" aria-hidden="true">{home.intro.words[index]}</div>
            <div><h3>{item.title}</h3><p>{item.text}</p><p className="max-service__example">{item.example}</p></div>
          </article>
        ))}
      </section>

      <section className="max-process" aria-labelledby="max-process-title">
        <h2 id="max-process-title">{home.process.label}</h2>
        <ol>{home.process.steps.map((step, index) => <li key={step.title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </section>

      <section className="max-journal" aria-labelledby="max-journal-title">
        <div className="max-section-head"><h2 id="max-journal-title">{copy.extra.nav.articles}</h2><Link href={localePath(locale, '/posts')}>{copy.extra.articlesPage.back}<Arrow /></Link></div>
        <ul>{articles.map((article) => <li key={article.slug}><Link href={localePath(locale, `/posts/${article.slug}`)}><span className="max-journal__kind">{article.kind}</span><h3>{article.title}</h3><span>{article.date}</span><Arrow /></Link></li>)}</ul>
      </section>

      <section className="max-contact" aria-labelledby="max-contact-title">
        <span className="max-contact__mark" aria-hidden="true">isaaac/ai</span>
        <h2 id="max-contact-title">{home.finalCta.title}</h2>
        <p>{home.finalCta.text}</p>
        <ContactModal locale={locale} f={copy.extra.form} label={home.finalCta.cta} variant="max-action" />
      </section>
    </div>
  );
}
