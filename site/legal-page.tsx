import type { Copy } from '@/content/copy';
import type { Locale } from '@/lib/locale';
import { RichText } from './rich-text';
import { Spot } from './spots';

type LegalSection = { heading: string; body: string };

export function LegalPage({
  locale,
  copy,
  page,
}: {
  locale: Locale;
  copy: Copy;
  page: 'privacy' | 'accessibility';
}) {
  const legal = copy.legal[page];

  const sections: LegalSection[] = [];
  const dict = legal as unknown as Record<string, string>;
  for (let i = 1; i <= 9; i += 1) {
    const heading = dict[`s${i}h`];
    const body = dict[`s${i}`];
    if (heading && body) sections.push({ heading, body });
  }

  return (
    <>
      <section className="site-screen site-screen--dark page-hero page-hero--short">
        <Spot name="proposal" className="page-hero__spot" />
        <p className="page-hero__eyebrow">{legal.eyebrow}</p>
        <h1 className="page-hero__title">{legal.h1}</h1>
        <p className="page-hero__lead">{legal.lead}</p>
      </section>

      <section className="site-screen site-screen--white prose-section">
        <div className="prose">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>
                <RichText text={section.body} locale={locale} />
              </p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
