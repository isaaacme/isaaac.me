import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';
import { Spot } from './spots';
import { NotFoundSuggestions } from './not-found-suggestions';

type LinkKey = keyof Copy['extra']['notFound']['links'];

const INDEX_KEYS: { key: LinkKey; path: string }[] = [
  { key: 'posts', path: '/posts' },
  { key: 'projects', path: '/projects' },
  { key: 'contact', path: '/contact' },
  { key: 'home', path: '/' },
];

export function NotFoundPage({ locale, copy }: { locale: Locale; copy: Copy }) {
  const nf = copy.extra.notFound;
  return (
    <div className="site-screen site-screen--white not-found-page">
      <div className="not-found__inner">
        <header className="page-hero not-found-hero">
          <div className="page-hero__spot" aria-hidden="true">
            <Spot name="signpost" />
          </div>
          <p className="page-hero__eyebrow">404</p>
          <h1 className="page-hero__title page-hero__title--article">{nf.title}</h1>
          <p className="page-hero__lead">{nf.text}</p>
        </header>

        <NotFoundSuggestions locale={locale} copy={copy} />

        <nav className="not-found__index" aria-label={nf.indexTitle}>
          <h2 className="not-found__index-title">{nf.indexTitle}</h2>
          <ul className="not-found__list">
            {INDEX_KEYS.map(({ key, path }) => {
              const link = nf.links[key];
              return (
                <li key={key}>
                  <Link className="not-found__link" href={localePath(locale, path)}>
                    <span className="not-found__link-label">{link.label}</span>
                    <span className="not-found__link-desc">{link.desc}</span>
                    <svg className="not-found__arrow" viewBox="0 0 28 12" fill="none" aria-hidden="true">
                      <path d="M0 6h26M20.5.5 26 6l-5.5 5.5" />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
