import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import { ContactForm } from './contact-form';
import { Spot } from './spots';

export function ContactPage({ locale, copy }: { locale: Locale; copy: Copy }) {
  const c = copy.contact;
  return (
    <div className="contact-page">
      <div className="site-screen site-screen--white contact-page__body">
        <div className="contact-page__inner">
          <header className="page-hero contact-hero">
            <div className="page-hero__spot" aria-hidden="true">
              <Spot name="calendar" />
            </div>
            <p className="page-hero__eyebrow">{c.eyebrow}</p>
            <h1 className="page-hero__title page-hero__title--article">
              <span>{c.titleLine1}</span>
              <span className="page-hero__title-accent">{c.titleLine2}</span>
            </h1>
            <p className="page-hero__lead">{c.lead}</p>
            <ul className="page-hero__facts contact-hero__facts">
              {c.facts.map((fact) => (
                <li key={fact}>
                  <span className="contact-page__check" aria-hidden="true">&#10003;</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </header>

          <div className="contact-panel">
            <ContactForm locale={locale} copy={copy} variant="sentence" />
          </div>
        </div>
      </div>
    </div>
  );
}
