import type { Metadata } from 'next';
import { getCopy } from '@/content/copy';
import { NotFoundPage } from '@/site/not-found';

const copy = getCopy('he');

export const metadata: Metadata = { title: '404' };

export default function NotFound() {
  return <NotFoundPage locale="he" copy={copy} />;
}
