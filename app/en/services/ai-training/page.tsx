import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { getEducationCopy } from '@/content/education';
import { pageMetadata } from '@/lib/seo';
import { EducationOverview } from '@/site/education-overview';

const copy = getCopy('en');
const overview = getEducationCopy('en').overview;

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/services/ai-training',
  title: overview.title,
  description: overview.metaDescription,
  image: `/og/services-ai-training-en.png`,
});

export default function Page() {
  return <EducationOverview locale="en" copy={copy} />;
}
