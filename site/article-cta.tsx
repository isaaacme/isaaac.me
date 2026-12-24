import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';
import { ContactForm } from './contact-form';

export function ArticleCta({ locale, copy, slug }: { locale: Locale; copy: Copy; slug: string }) {
  const c = copy.extra.articleCta;
  return (
    <section className="site-screen site-screen--white article-cta" aria-labelledby="article-cta-title">
      <div className="article-cta__inner">
        <header className="article-cta__head">
          <p className="article-cta__eyebrow">{c.eyebrow}</p>
          <h2 className="article-cta__title" id="article-cta-title">{c.title}</h2>
          <p className="article-cta__lead">{c.lead}</p>
        </header>
        <div className="contact-panel">
          <ContactForm locale={locale} copy={copy} source="article" page={localePath(locale, `/posts/${slug}`)} variant="sentence" />
        </div>
      </div>
    </section>
  );
}
