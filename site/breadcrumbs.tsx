import Link from 'next/link';
import { localePath, type Locale } from '@/lib/locale';
import { absoluteUrl } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';

export type Crumb = {
  label: string;
  /** Locale-neutral route path, e.g. `/posts`. Omit for the current page. */
  path?: string;
};

/** Visible breadcrumb trail plus matching BreadcrumbList JSON-LD. */
export function Breadcrumbs({
  locale,
  items,
  currentPath,
}: {
  locale: Locale;
  items: Crumb[];
  /** Locale-neutral path of the current page, used for the last item's URL. */
  currentPath: string;
}) {
  const homePath = '/';
  const trail: Crumb[] = [
    { label: locale === 'he' ? 'ראשי' : 'Home', path: homePath },
    ...items,
  ];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: absoluteUrl(locale, crumb.path ?? currentPath),
    })),
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <nav className="breadcrumbs" aria-label="breadcrumb">
        <ol>
          {trail.map((crumb, index) => {
            const last = index === trail.length - 1;
            return (
              <li key={`${crumb.label}-${index}`}>
                {last || !crumb.path ? (
                  <span aria-current="page">{crumb.label}</span>
                ) : (
                  <Link href={localePath(locale, crumb.path)}>{crumb.label}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
