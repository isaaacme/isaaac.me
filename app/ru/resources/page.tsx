import { getArchivePage } from '@/content/archive';
import { archivePageMetadata } from '@/lib/archive-seo';
import { ArchiveContentPage } from '@/site/archive-content-page';

const page = getArchivePage('ru', 'resources')!;
export const metadata = archivePageMetadata(page);

export default function Page() {
  return <ArchiveContentPage page={page} />;
}
