import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCopy } from '@/content/copy';
import { getService } from '@/content/services';
import { pageMetadata } from '@/lib/seo';
import { ServicePageView } from '@/site/service-page';

const copy = getCopy('he');
const service = getService('custom-development', 'he');

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: `/services/custom-development`,
  title: service?.title ?? '',
  description: service?.metaDescription ?? '',
  image: '/og/services-custom-development-he.png',
});

export default function Page() {
  if (!service) notFound();
  return <ServicePageView service={service} locale="he" copy={copy} />;
}
