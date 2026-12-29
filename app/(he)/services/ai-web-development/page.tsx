import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCopy } from '@/content/copy';
import { getSubjectHub } from '@/content/education';
import { pageMetadata } from '@/lib/seo';
import { SubjectHubPage } from '@/site/subject-hub';

const copy = getCopy('he');
const hub = getSubjectHub('ai-web-development', 'he');

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: `/services/ai-web-development`,
  title: hub?.title ?? '',
  description: hub?.metaDescription ?? '',
  image: `/og/services-ai-web-development-he.png`,
});

export default function Page() {
  if (!hub) notFound();
  return <SubjectHubPage hub={hub} locale="he" copy={copy} />;
}
