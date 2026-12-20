export function publicPreviewOnly(platform: string, chosen: string[]): boolean;
export function parseSite(raw: string): { url: string; host: string } | null;
export function createPlan(input: {
  website: string;
  authorized: boolean;
  platform: string;
  dns: string;
  registrar: string;
  extraNeeds: string;
  features: string[];
  locale?: 'he' | 'en';
  observedPaths?: string[];
}): {
  site: { url: string; host: string };
  fit: string;
  summary: string;
  sections: string[];
  plan: string;
  prompt: string;
  fileName: string;
} | null;
