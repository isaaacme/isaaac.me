import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { BookingReturn } from '@/site/booking-return';

export const metadata: Metadata = pageMetadata({
  locale: 'he',
  path: `/services/help-calls/return`,
  title: 'אישור הזמנה — שיחת עזרה',
  description: 'אישור הזמנה — שיחת עזרה',
});

export default function Page() {
  return (
    <main className="booking-return-page">
      <BookingReturn locale="he" />
    </main>
  );
}
