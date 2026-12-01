import { getCopy } from '@/content/copy';
import { NotFoundPage } from '@/site/not-found';

const copy = getCopy('en');

export default function NotFound() {
  return <NotFoundPage locale="en" copy={copy} />;
}
