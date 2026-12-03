import type { Metadata } from 'next';
import '@fontsource/anton/400.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/jetbrains-mono/400.css';
import '@/app/globals.css';
import '@/app/themes.css';
import { ThemePicker } from '@/site/theme-picker';
import { StyleModeProvider } from '@/site/style-mode';
import '@/app/maximalist.css';
import '@/app/document.css';
import { getCopy } from '@/content/copy';
import { AnalyticsTracker } from '@/site/analytics-tracker';
import { SiteFooter, SiteHeader } from '@/site/chrome';
import { CookieNotice } from '@/site/cookie-notice';
import { ScrollFx } from '@/site/scroll-fx';

const copy = getCopy('he');

export const metadata: Metadata = {
  metadataBase: new URL('https://isaaac.me'),
  title: {
    default: copy.site.title,
    template: '%s | isaaac/ai',
  },
  description: copy.site.description,
  icons: { icon: '/favicon.svg' },
};

export default function HeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl" data-scroll-behavior="smooth">
      <body>
        <StyleModeProvider>
        <a className="skip-link" href="#main">{copy.chrome.skipLink}</a>
        <SiteHeader locale="he" copy={copy} />
        <main id="main" className="site-stage">{children}</main>
        <ScrollFx />
        <SiteFooter locale="he" copy={copy} />
        <AnalyticsTracker />
        <CookieNotice locale="he" copy={copy.cookie} />
        <ThemePicker locale="he" />
        </StyleModeProvider>
      </body>
    </html>
  );
}
