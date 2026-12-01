import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { localePath, type Locale } from '@/lib/locale';

/**
 * Renders copy strings that carry a tiny inline markup:
 *   <contact>…</contact>       → contact page link
 *   <contactPage>…</contactPage> → contact page link
 *   <a>…</a>                   → LinkedIn privacy policy (external)
 *   <strong>…</strong>         → <strong>
 */
export function RichText({ text, locale }: { text: string; locale: Locale }) {
  const parts: ReactNode[] = [];
  const pattern = /<(contact|contactPage|a|strong)>([\s\S]*?)<\/\1>/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(<Fragment key={key++}>{text.slice(last, match.index)}</Fragment>);
    const [, tag, inner] = match;
    if (tag === 'a') {
      parts.push(
        <a key={key++} href="https://www.linkedin.com/legal/privacy-policy" target="_blank" rel="noreferrer">
          {inner}
        </a>,
      );
    } else if (tag === 'strong') {
      parts.push(<strong key={key++}>{inner}</strong>);
    } else {
      parts.push(
        <Link key={key++} href={localePath(locale, '/contact')}>
          {inner}
        </Link>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={key++}>{text.slice(last)}</Fragment>);

  return <>{parts}</>;
}
