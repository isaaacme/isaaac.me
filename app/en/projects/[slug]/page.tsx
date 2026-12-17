import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCopy } from '@/content/copy';
import { getProject, projects } from '@/content/projects';
import { pageMetadata } from '@/lib/seo';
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
    description: localized.description,
    imageAlt: copy.project.imageAlt.replace('{title}', localized.title),
    image: `/og/projects-${slug}.png`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getProject(slug)) notFound();
  return <ProjectPage locale="en" copy={copy} slug={slug} />;
}
