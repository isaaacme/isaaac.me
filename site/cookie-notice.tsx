'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Copy } from '@/content/copy';
import { getAnalyticsConsent, setAnalyticsConsent } from '@/lib/analytics';
import { localePath, type Locale } from '@/lib/locale';

export function CookieNotice({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Copy['cookie'];
}) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(!getAnalyticsConsent()));
    return () => cancelAnimationFrame(frame);
  }, []);

  function acknowledgeAnalytics() {
    setAnalyticsConsent('granted');
    setVisible(false);
  }

  const basePath = pathname?.replace(/^\/en(?=\/|$)/, '') || '/';
  if (!visible || basePath === '/contact') return null;

  return (
    <aside className="cookie-notice" aria-label={copy.label}>
      <p>
        <strong>{copy.strong}</strong> {copy.textBefore}
        <Link href={localePath(locale, '/privacy')}>{copy.privacyLink}</Link>
        {copy.textAfter}
      </p>
      <div className="cookie-notice-actions">
        <button type="button" className="btn btn--accent cookie-notice-ack" onClick={acknowledgeAnalytics}>
          {copy.acknowledge}
        </button>
      </div>
    </aside>
  );
}
