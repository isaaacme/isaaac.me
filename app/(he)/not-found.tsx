import { getCopy } from '@/content/copy';
import { NotFoundPage } from '@/site/not-found';

const copy = getCopy('he');

export default function NotFound() {
  return <NotFoundPage locale="he" copy={copy} />;
}
