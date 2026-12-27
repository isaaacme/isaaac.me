import type { Metadata } from 'next';
import { getAiStarterResources } from '@/lib/ai-starter-content';
import { pageMetadata } from '@/lib/seo';
import { AiStarter } from '@/site/ai-starter';
import './ai-starter.css';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  path: '/tools/ai-starter',
  title: 'My First AI — Your practical starting point',
  description: 'Answer six simple questions and get a practical AI starter roadmap: suitable tools, a first-week plan and relevant resources — no email required.',
  ogTitle: 'My First AI — Find your starting point',
  ogDescription: 'A free, practical starting plan for using AI in your real work.',
});

export default function Page() {
  return <AiStarter locale="en" resources={getAiStarterResources('en')} />;
}
