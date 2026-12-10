import type { Metadata } from 'next';
import '@fontsource/anton/400.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/jetbrains-mono/400.css';
import '@/app/globals.css';
import '@/app/themes.css';
import '@/app/maximalist.css';
import '@/app/document.css';
import { getCopy } from '@/content/copy';
import { AnalyticsTracker } from '@/site/analytics-tracker';
import { SiteFooter, SiteHeader } from '@/site/chrome';
import { ScrollFx } from '@/site/scroll-fx';

// Minimal Spanish presence: editorial content in Spanish, site chrome in
// English (the audience for these articles already reads the EN versions).
const copy = getCopy('en');

export const metadata: Metadata = {
  metadataBase: new URL('https://isaaac.me'),
  title: {
    default: copy.site.title,
    template: '%s | isaaac/ai',
  },
  icons: { icon: '/favicon.svg' },
};

export default function EsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" dir="ltr" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">{copy.chrome.skipLink}</a>
        <SiteHeader locale="en" copy={copy} showLocaleSwitch={false} />
        <main id="main" className="site-stage">{children}</main>
        <ScrollFx />
        <SiteFooter locale="en" copy={copy} />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
