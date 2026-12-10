import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { pageMetadata } from '@/lib/seo';
import { ProjectsIndex } from '@/site/projects-index';

const copy = getCopy('en');

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/projects',
  title: copy.projectsIndex.meta.title,
  description: copy.projectsIndex.meta.description,
  ogTitle: copy.projectsIndex.meta.ogTitle,
  ogDescription: copy.projectsIndex.meta.ogDescription,
  imageAlt: copy.projectsIndex.meta.imageAlt,
  image: '/og/projects-en.png',
});

export default function Page() {
  return <ProjectsIndex locale="en" copy={copy} />;
}
