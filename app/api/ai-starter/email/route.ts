import { createAiStarterRoadmap, normalizeAiStarterAnswers } from '@/lib/ai-starter';
import { getAiStarterResources } from '@/lib/ai-starter-content';
import { brandedEmail, ownerEmail, sendMail } from '@/lib/mail';
import { localePath, type Locale } from '@/lib/locale';
import { siteUrl } from '@/lib/seo';

const hits = new Map<string, number[]>();
const sent = new Map<string, number>();
const WINDOW_MS = 60 * 60 * 1000;
const IDEMPOTENCY_MS = 24 * 60 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const MAX_BODY = 20_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function error(status: number, code: string) {
  return Response.json({ error: code }, { status });
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ?? request.headers.get('host') ?? new URL(request.url).host;
  let originHost = '';
  try {
    originHost = origin ? new URL(origin).host : '';
  } catch {
    return error(403, 'origin');
  }
  if (!originHost || originHost !== host) return error(403, 'origin');
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return error(415, 'content_type');
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return error(413, 'too_large');

  const ip = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => time > now - WINDOW_MS);
  if (recent.length >= MAX_ATTEMPTS) return error(429, 'rate_limited');
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10000) hits.clear();

  let body: { email?: unknown; locale?: unknown; answers?: unknown; idempotencyKey?: unknown; websiteTrap?: unknown };
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return error(413, 'too_large');
    body = JSON.parse(text);
  } catch {
    return error(400, 'invalid_body');
  }
  if (!body || typeof body !== 'object' || body.websiteTrap) return error(422, 'invalid_fields');
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const locale: Locale = body.locale === 'en' ? 'en' : 'he';
  const key = typeof body.idempotencyKey === 'string' ? body.idempotencyKey.slice(0, 80) : '';
  if (email.length > 254 || !emailPattern.test(email) || key.length < 8) return error(422, 'invalid_fields');
  if (sent.has(key) && sent.get(key)! > now - IDEMPOTENCY_MS) return Response.json({ ok: true, duplicate: true });

  const answers = normalizeAiStarterAnswers(body.answers);
  const resources = getAiStarterResources(locale);
  const roadmap = createAiStarterRoadmap(answers, resources, { locale });
  const owner = ownerEmail();
  if (!owner || !process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL) return error(503, 'not_configured');

  const hebrew = locale === 'he';
  const toolUrl = `${siteUrl}${localePath(locale, '/tools/ai-starter')}`;
  const contactUrl = `${siteUrl}${localePath(locale, '/contact')}`;
  const selectedResources = roadmap.contentIds
    .map((id) => resources.find((resource) => resource.id === id))
    .filter((resource): resource is NonNullable<typeof resource> => Boolean(resource));
  const lines = [
    roadmap.profileSummary[locale],
    '',
    hebrew ? 'כלים מומלצים:' : 'Recommended tools:',
    ...roadmap.recommendations.flatMap((tool) => [
      `- ${tool.name} — ${tool.headline[locale]}`,
      `  ${tool.reason[locale]}`,
      `  ${hebrew ? 'משימה ראשונה' : 'First task'}: ${tool.exercise[locale]}`,
      `  ${hebrew ? 'פרומפט לדוגמה' : 'Starter prompt'}: ${tool.samplePrompt[locale]}`,
      `  ${tool.officialUrl}`,
    ]),
    '',
    hebrew ? 'השבוע הראשון:' : 'Your first week:',
    ...roadmap.plan.map((stage) => `- ${stage.title[locale]}: ${stage.exercise[locale]}`),
    ...(selectedResources.length ? [
      '',
      hebrew ? 'להמשיך ללמוד:' : 'Keep learning:',
      ...selectedResources.map((resource) => `- ${resource.title} — ${resource.canonicalUrl.startsWith('/') ? `${siteUrl}${resource.canonicalUrl}` : resource.canonicalUrl}`),
    ] : []),
    '',
    hebrew ? `רוצים עזרה ליישם? ${contactUrl}` : `Want help putting this into practice? ${contactUrl}`,
    hebrew ? 'ההודעה נשלחה כי ביקשתם עותק במייל. לא נוספתם לרשימת דיוור.' : 'You requested this one-time roadmap email. No marketing subscription was added.',
  ];

  const delivered = await sendMail({
    to: email,
    bcc: [owner],
    subject: hebrew ? 'מפת הדרכים שלכם ל-AI' : 'Your AI starter roadmap',
    text: lines.join('\n'),
    html: brandedEmail({
      hebrew,
      title: hebrew ? 'מפת הדרכים שלכם ל-AI' : 'Your AI starter roadmap',
      paragraphs: [
        roadmap.profileSummary[locale],
        hebrew ? `הכלים המומלצים: ${roadmap.recommendations.map((tool) => tool.name).join(', ')}.` : `Recommended tools: ${roadmap.recommendations.map((tool) => tool.name).join(', ')}.`,
        ...roadmap.recommendations.map((tool) => `${tool.name}: ${tool.headline[locale]} ${tool.reason[locale]} ${hebrew ? 'משימה ראשונה' : 'First task'}: ${tool.exercise[locale]} ${hebrew ? 'פרומפט' : 'Prompt'}: ${tool.samplePrompt[locale]} ${tool.officialUrl}`),
        hebrew ? `השבוע הראשון: ${roadmap.plan.map((stage) => `${stage.title.he}: ${stage.exercise.he}`).join(' | ')}` : `Your first week: ${roadmap.plan.map((stage) => `${stage.title.en}: ${stage.exercise.en}`).join(' | ')}`,
        ...(selectedResources.length ? [`${hebrew ? 'להמשיך ללמוד' : 'Keep learning'}: ${selectedResources.map((resource) => `${resource.title} (${resource.canonicalUrl.startsWith('/') ? `${siteUrl}${resource.canonicalUrl}` : resource.canonicalUrl})`).join(' · ')}`] : []),
      ],
      cta: { label: hebrew ? 'לפתוח את הכלי שוב' : 'Open the tool again', url: toolUrl },
      footnote: hebrew ? 'הודעה חד-פעמית. לא נוספתם לרשימת דיוור.' : 'One-time roadmap delivery. No marketing subscription was added.',
    }),
  });
  if (!delivered.ok) return error(502, 'send_failed');
  sent.set(key, now);
  if (sent.size > 10000) sent.clear();
  console.info('[ai-starter] roadmap email sent');
  return Response.json({ ok: true });
}
