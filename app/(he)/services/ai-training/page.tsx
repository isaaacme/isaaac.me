import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { getEducationCopy } from '@/content/education';
import { pageMetadata } from '@/lib/seo';
import { EducationOverview } from '@/site/education-overview';

const copy = getCopy('he');
const overview = getEducationCopy('he').overview;

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: '/services/ai-training',
  title: overview.title,
  description: overview.metaDescription,
  image: `/og/services-ai-training-he.png`,
});

export default function Page() {
  return <EducationOverview locale="he" copy={copy} />;
}
