import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCopy } from '@/content/copy';
import { getProject, projects } from '@/content/projects';
import { pageMetadata, siteUrl, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
import { ProjectPage } from '@/site/project-page';

const copy = getCopy('en');

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const localized = project['en'];
  return pageMetadata({
    locale: 'en',
    path: `/projects/${slug}`,
    title: localized.seoTitle ?? localized.title,
    ogTitle: localized.title,
    description: localized.seoDescription ?? localized.description,
    imageAlt: copy.project.imageAlt.replace('{title}', localized.title),
    image: `/og/projects-${slug}.png`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const localized = project['en'];
  const image = project.images.find((im) => im.role === 'featured') ?? project.images[0];
  const description = localized.seoDescription ?? localized.description;
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'en',
          path: `/projects/${slug}`,
          name: localized.seoTitle ?? localized.title,
          description,
          mainEntity: {
            '@type': 'CreativeWork',
            name: localized.title,
            description,
            ...(image ? { image: `${siteUrl}${image.src}` } : {}),
            creator: { '@type': 'Person', '@id': `${siteUrl}/#person` },
          },
        })}
      />
      <ProjectPage locale="en" copy={copy} slug={slug} />
    </>
  );
}
