import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCopy } from '@/content/copy';
import { getSubjectHub } from '@/content/education';
import { pageMetadata } from '@/lib/seo';
import { SubjectHubPage } from '@/site/subject-hub';

const copy = getCopy('he');
const hub = getSubjectHub('ai-for-business', 'he');

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: `/services/ai-for-business`,
  title: hub?.title ?? '',
  description: hub?.metaDescription ?? '',
  image: `/og/services-ai-for-business-he.png`,
});

export default function Page() {
  if (!hub) notFound();
  return <SubjectHubPage hub={hub} locale="he" copy={copy} />;
}
