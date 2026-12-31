import type { Metadata } from 'next';
import { getAiStarterResources } from '@/lib/ai-starter-content';
import { pageMetadata, webAppJsonLd, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/site/json-ld';
import { AiStarter } from '@/site/ai-starter';
import { AiStarterStatic } from '@/site/ai-starter-static';
import './ai-starter.css';

const description =
  'Answer six simple questions and get a practical AI starter roadmap: suitable tools, a first-week plan and relevant resources — no email required.';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/tools/ai-starter',
  title: 'My First AI — Your practical starting point',
  description,
  ogTitle: 'My First AI — Find your starting point',
  ogDescription: 'A free, practical starting plan for using AI in your real work.',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale: 'en',
          path: '/tools/ai-starter',
          name: 'My First AI',
          description,
          mainEntity: webAppJsonLd('My First AI', description),
        })}
      />
      <AiStarter locale="en" resources={getAiStarterResources('en')} />
      <AiStarterStatic locale="en" />
    </>
  );
}
