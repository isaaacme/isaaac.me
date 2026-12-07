import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { RedeemFlow } from '@/site/redeem-flow';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: `/en/services/help-calls/use`,
  title: 'Book a bundle call',
  description: 'Book a bundle call',
});

export default function Page() {
  return (
    <main className="booking-return-page">
      <RedeemFlow locale="en" />
    </main>
  );
}
