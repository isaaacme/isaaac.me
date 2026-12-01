import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import { ContactForm } from './contact-form';

export function ContactPage({ locale, copy }: { locale: Locale; copy: Copy }) {
  const c = copy.contact;
  return (
    <>
      <section className="site-screen site-screen--dark page-hero">
        <p className="page-hero__eyebrow">{c.eyebrow}</p>
        <h1 className="page-hero__title">
          <span>{c.titleLine1}</span>
          <span className="page-hero__title-accent">{c.titleLine2}</span>
        </h1>
        <p className="page-hero__lead">{c.lead}</p>
        <ul className="page-hero__facts">
          {c.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>

      <section className="site-screen site-screen--white contact-section">
        <div className="contact-panel">
          <p className="contact-panel__eyebrow">{c.eyebrow}</p>
          <ContactForm locale={locale} copy={copy} />
        </div>
      </section>
    </>
  );
}
