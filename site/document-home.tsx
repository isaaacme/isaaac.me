import Image from 'next/image';
import Link from 'next/link';
import { getArticles } from '@/content/articles';
import type { Copy } from '@/content/copy';
import { projects } from '@/content/projects';
import { localePath, type Locale } from '@/lib/locale';
import { ContactModal } from './contact-modal';


const SERVICE_LINKS = [
  { label: 'לפרטים על עיצוב ובניית אתרים', href: '/services/websites' },
  { label: 'לפרטים על אוטומציה לעסק', href: '/services/automation' },
  { label: 'לפרטים על הדרכה והטמעת AI', href: '/services/ai-training' },
];

export function DocumentHome({ locale, copy }: { locale: Locale; copy: Copy }) {
  const home = copy.home;
  const articles = getArticles(locale).slice(0, 4);

  return (
    <div className="document-home">
      <section className="document-hero" aria-labelledby="document-title">
        <Image className="document-hero__portrait" src="/images/isaac/portrait.webp" alt={home.hero.portraitAlt} width={480} height={640} sizes="220px" loading="eager" />
        <div>
          <h1 id="document-title">{home.hero.title1}</h1>
          <p>{home.hero.lead}</p>
          <p><ContactModal locale={locale} f={copy.extra.form} label={home.hero.cta} variant="document-button" />{' '}<a href="#work">{home.hero.secondary}</a></p>
        </div>
      </section>
      <section id="work" aria-labelledby="document-work-title">
        <h2 id="document-work-title">{home.works.label}</h2>
        <div className="document-projects">
          {projects.map((project) => {
            const image = project.images.find((image) => image.role === 'featured') ?? project.images[0];
            return (
              <article key={project.slug}>
                <Link href={localePath(locale, `/projects/${project.slug}`)}>
                  <span className="document-projects__image"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 360px" /></span>
                  <h3>{project[locale].title}</h3>
                </Link>
                <p>{project[locale].subtitle}</p>
              </article>
            );
          })}
        </div>
        <p><Link href={localePath(locale, '/projects')}>{home.works.all}</Link></p>
      </section>
      <section aria-labelledby="document-services-title">
        <h2 id="document-services-title">{home.needs.label}</h2>
        {home.needs.items.map((item, index) => (
            <article key={item.problem}>
              <h3>{item.problem}</h3>
              <p><strong>{item.solution}</strong></p>
              <p>{item.text}</p>
              {locale === 'he' ? (
                <p><Link href={SERVICE_LINKS[index].href}>{SERVICE_LINKS[index].label} ←</Link></p>
              ) : null}
            </article>
          ))}
      </section>
      <section aria-labelledby="document-process-title">
        <h2 id="document-process-title">{home.process.label}</h2>
        <ol>{home.process.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </section>
      <section aria-labelledby="document-articles-title">
        <h2 id="document-articles-title">{copy.extra.nav.articles}</h2>
        <ul>{articles.map((article) => <li key={article.slug}><Link href={localePath(locale, `/posts/${article.slug}`)}>{article.title}</Link>{' '}<time dateTime={article.date}>{article.date}</time></li>)}</ul>
        <p><Link href={localePath(locale, '/posts')}>{copy.extra.articlesPage.back}</Link></p>
      </section>
      <section aria-labelledby="document-contact-title">
        <h2 id="document-contact-title">{home.finalCta.title}</h2>
        <p>{home.finalCta.text}</p>
        <ContactModal locale={locale} f={copy.extra.form} label={home.finalCta.cta} variant="document-button" />
      </section>
    </div>
  );
}
