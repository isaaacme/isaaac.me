import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { RedeemFlow } from '@/site/redeem-flow';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: `/services/help-calls/use`,
  title: 'תיאום שיחה מהחבילה',
  description: 'תיאום שיחה מהחבילה',
});

export default function Page() {
  return (
    <main className="booking-return-page">
      <RedeemFlow locale="he" />
    </main>
  );
}
