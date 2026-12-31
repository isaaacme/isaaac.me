import type { Metadata } from 'next';
import '@fontsource/anton/400.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/jetbrains-mono/400.css';
import '@/app/globals.css';
import '@/app/themes.css';
import '@/app/maximalist.css';
import '@/app/document.css';
import { ArchiveShell } from '@/site/archive-chrome';

export const metadata: Metadata = {
  metadataBase: new URL('https://isaaac.me'),
  title: {
    default: 'isaaac/ai — archivo en español',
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
        <ArchiveShell locale="es">{children}</ArchiveShell>
      </body>
    </html>
  );
}
