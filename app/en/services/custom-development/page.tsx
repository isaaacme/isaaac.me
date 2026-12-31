import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCopy } from '@/content/copy';
import { getService } from '@/content/services';
import { pageMetadata } from '@/lib/seo';
import { ServicePageView } from '@/site/service-page';

const copy = getCopy('en');
const service = getService('custom-development', 'en');

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: `/services/custom-development`,
  title: service?.title ?? '',
  description: service?.metaDescription ?? '',
  image: '/og/services-custom-development-en.png',
});

export default function Page() {
  if (!service) notFound();
  return <ServicePageView service={service} locale="en" copy={copy} />;
}
