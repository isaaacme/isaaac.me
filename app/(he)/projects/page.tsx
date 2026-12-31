import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { projects } from '@/content/projects';
import { absoluteUrl, itemListJsonLd, pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
import { ProjectsIndex } from '@/site/projects-index';

const copy = getCopy('he');

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/projects',
  title: copy.projectsIndex.meta.title,
  description: copy.projectsIndex.meta.description,
  ogTitle: copy.projectsIndex.meta.ogTitle,
  ogDescription: copy.projectsIndex.meta.ogDescription,
  imageAlt: copy.projectsIndex.meta.imageAlt,
  image: '/og/projects-he.png',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'he',
          path: '/projects',
          type: 'CollectionPage',
          name: copy.projectsIndex.meta.title,
          description: copy.projectsIndex.meta.description,
          mainEntity: itemListJsonLd(
            projects.map((p) => ({ name: p.he.title, url: absoluteUrl('he', `/projects/${p.slug}`) })),
          ),
        })}
      />
      <ProjectsIndex locale="he" copy={copy} />
    </>
  );
}
