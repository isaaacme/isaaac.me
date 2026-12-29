export const GA_MEASUREMENT_ID = 'G-D63XWMXRE0';
export const ANALYTICS_CONSENT_COOKIE = 'isaaac_analytics_consent';
export const ANALYTICS_CONSENT_EVENT = 'isaaac:analytics-consent';

export type AnalyticsConsent = 'granted' | 'denied';
type AnalyticsValue = string | number | boolean | undefined;
type AnalyticsParameters = Record<string, AnalyticsValue>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getAnalyticsConsent(): AnalyticsConsent | null {
  if (typeof document === 'undefined') return null;
  const cookie = document.cookie
    .split(';')
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${ANALYTICS_CONSENT_COOKIE}=`));
  const value = cookie?.split('=')[1];
  return value === 'granted' || value === 'denied' ? value : null;
}

export function setAnalyticsConsent(consent: AnalyticsConsent) {
  if (typeof window === 'undefined') return;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${ANALYTICS_CONSENT_COOKIE}=${consent}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent<AnalyticsConsent>(ANALYTICS_CONSENT_EVENT, { detail: consent }));
}

// Events fired before gtag is set up (e.g. child effects that run before the
// layout's tracker) are held here and sent once the tracker initializes.
const pendingEvents: [string, AnalyticsParameters][] = [];

export function trackEvent(name: string, parameters: AnalyticsParameters = {}) {
  if (typeof window === 'undefined') return;
  if (window.gtag) {
    window.gtag('event', name, parameters);
    return;
  }
  if (getAnalyticsConsent() === 'denied' || pendingEvents.length >= 50) return;
  pendingEvents.push([name, parameters]);
}

export function flushPendingEvents() {
  if (typeof window === 'undefined' || !window.gtag) return;
  for (const [name, parameters] of pendingEvents.splice(0)) window.gtag('event', name, parameters);
}
