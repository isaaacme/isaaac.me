/**
 * Shared (server + client) configuration for the help-calls booking system.
 * No secrets in this file — it is imported by client components too.
 */

export type PackageId = 'single' | 'bundle3' | 'bundle5' | 'test';

export const PACKAGES: Record<
  PackageId,
  {
    id: PackageId;
    /** Total calls the payment covers, including the one booked now. */
    calls: number;
    /** Price in ILS, VAT inclusive. */
    price: number;
    he: { name: string; incomeDescription: string };
    en: { name: string; incomeDescription: string };
  }
> = {
  single: {
    id: 'single',
    calls: 1,
    price: 350,
    he: { name: 'שיחת עזרה אחת', incomeDescription: 'שיחת עזרה טכנית — שעה' },
    en: { name: 'Single help call', incomeDescription: 'One-hour technical help call' },
  },
  bundle3: {
    id: 'bundle3',
    calls: 3,
    price: 950,
    he: { name: 'חבילת 3 שיחות', incomeDescription: 'חבילת 3 שיחות עזרה טכניות — שעה כל אחת' },
    en: { name: '3-call bundle', incomeDescription: 'Bundle of 3 one-hour technical help calls' },
  },
  bundle5: {
    id: 'bundle5',
    calls: 5,
    price: 1500,
    he: { name: 'חבילת 5 שיחות', incomeDescription: 'חבילת 5 שיחות עזרה טכניות — שעה כל אחת' },
    en: { name: '5-call bundle', incomeDescription: 'Bundle of 5 one-hour technical help calls' },
  },
  // Hidden smoke-test package — only rendered when the page URL contains ?test.
  test: {
    id: 'test',
    calls: 1,
    price: 5,
    he: { name: 'בדיקת מערכת (₪1)', incomeDescription: 'בדיקת מערכת הזמנות' },
    en: { name: 'System test (₪1)', incomeDescription: 'Booking system test' },
  },
};

/** Minutes a chosen slot stays held while the client pays. */
export const HOLD_MINUTES = 30;
