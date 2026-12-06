import Link from 'next/link';
import type { Copy } from '@/content/copy';
import { localePath, type Locale } from '@/lib/locale';
import { Spot } from './spots';

export function NotFoundPage({ locale, copy }: { locale: Locale; copy: Copy }) {
  return (
    <section className="site-screen site-screen--dark page-hero">
      <Spot name="signpost" className="page-hero__spot" />
      <p className="page-hero__eyebrow">404</p>
      <h1 className="page-hero__title">{copy.extra.notFound.title}</h1>
      <p className="page-hero__lead">{copy.extra.notFound.text}</p>
      <Link className="btn btn--accent" href={localePath(locale, '/')}>
        {copy.extra.notFound.back}
      </Link>
    </section>
  );
}
