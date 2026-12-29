import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCopy } from '@/content/copy';
import { getSubjectHub } from '@/content/education';
import { pageMetadata } from '@/lib/seo';
import { SubjectHubPage } from '@/site/subject-hub';

const copy = getCopy('en');
const hub = getSubjectHub('ai-marketing', 'en');

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: `/services/ai-marketing`,
  title: hub?.title ?? '',
  description: hub?.metaDescription ?? '',
  image: `/og/services-ai-marketing-en.png`,
});

export default function Page() {
  if (!hub) notFound();
  return <SubjectHubPage hub={hub} locale="en" copy={copy} />;
}
