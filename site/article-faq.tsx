'use client';

import { useRef, useState } from 'react';
import type { ArticleFaq } from '@/content/articles';
import type { Locale } from '@/lib/locale';

type ArticleFaqLocale = Locale | 'ru' | 'es';

const DEFAULT_TITLE: Record<ArticleFaqLocale, string> = {
  he: 'שאלות ותשובות',
  en: 'Frequently asked questions',
  ru: 'Частые вопросы',
  es: 'Preguntas frecuentes',
};

export function ArticleFaq({ locale, slug, faq }: { locale: ArticleFaqLocale; slug: string; faq?: ArticleFaq }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  if (!faq?.items.length) return null;
  const title = faq.title ?? DEFAULT_TITLE[locale];
  const headingId = `article-faq-${slug}`;

  const onKeyDown = (current: number) => (e: React.KeyboardEvent) => {
    const count = faq.items.length;
    let next: number | null = null;
    if (e.key === 'ArrowDown') next = (current + 1) % count;
    else if (e.key === 'ArrowUp') next = (current - 1 + count) % count;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    if (next !== null) {
      e.preventDefault();
      buttons.current[next]?.focus();
    }
  };

  return (
    <section className="article-faq" aria-labelledby={headingId}>
      {faq.jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              inLanguage: locale,
              mainEntity: faq.items.map(({ q, a }) => ({
                '@type': 'Question',
                name: q,
                acceptedAnswer: { '@type': 'Answer', text: a },
              })),
            }),
          }}
        />
      )}
      <p className="article-faq__eyebrow">FAQ</p>
      <h2 id={headingId} className="article-faq__title">
        {title}
      </h2>
      <div className="article-faq__list">
        {faq.items.map(({ q, a }, i) => {
          const buttonId = `${headingId}-btn-${i}`;
          const panelId = `${headingId}-panel-${i}`;
          const open = openIndex === i;
          return (
            <div key={q} className="article-faq__item">
              <h3 className="article-faq__question">
                <button
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  id={buttonId}
                  className="article-faq__toggle"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? null : i)}
                  onKeyDown={onKeyDown(i)}
                >
                  {q}
                </button>
              </h3>
              <section
                id={panelId}
                aria-labelledby={buttonId}
                className="article-faq__panel"
                hidden={!open}
              >
                <p className="article-faq__answer">{a}</p>
              </section>
            </div>
          );
        })}
      </div>
    </section>
  );
}
