import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { BookingReturn } from '@/site/booking-return';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: `/en/services/help-calls/return`,
  title: 'Booking confirmation — help call',
  description: 'Booking confirmation — help call',
});

export default function Page() {
  return (
    <main className="booking-return-page">
      <BookingReturn locale="en" />
    </main>
  );
}
