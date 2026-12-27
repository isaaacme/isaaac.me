import { brandedEmail, ownerEmail, sendMail } from '@/lib/mail';

const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ?? request.headers.get('host') ?? new URL(request.url).host;
  let originHost = '';
  try {
    originHost = origin ? new URL(origin).host : '';
  } catch {
    return Response.json({ error: 'origin' }, { status: 403 });
  }
  if (!originHost || originHost !== host) {
    return Response.json({ error: 'origin' }, { status: 403 });
  }
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return Response.json({ error: 'content_type' }, { status: 415 });
  }
  if (Number(request.headers.get('content-length') ?? 0) > 2048) {
    return Response.json({ error: 'too_large' }, { status: 413 });
  }
  const ip = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => time > now - WINDOW_MS);
  if (recent.length >= MAX_ATTEMPTS) return Response.json({ error: 'rate_limited' }, { status: 429 });
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10000) hits.clear();

  let body: { email?: unknown; websiteTrap?: unknown; locale?: unknown };
  try {
    const text = await request.text();
    if (text.length > 2048) return Response.json({ error: 'too_large' }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: 'invalid_body' }, { status: 400 });
  }
  if (!body || typeof body !== 'object') return Response.json({ error: 'invalid_body' }, { status: 400 });
  if (body.websiteTrap) return Response.json({ error: 'invalid_fields' }, { status: 422 });
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const hebrew = body.locale === 'he';
  if (email.length > 254 || !emailPattern.test(email)) {
    return Response.json({ error: 'invalid_fields' }, { status: 422 });
  }
  const owner = ownerEmail();
  if (!owner || !process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL) {
    return Response.json({ error: 'not_configured' }, { status: 503 });
  }

  const delivered = await sendMail({
    to: email,
    bcc: [owner],
    subject: hebrew ? 'תוכנית המעבר שלכם ב-goSite Move' : 'Your free goSite Move planner',
    text: hebrew
      ? 'תודה שביקשתם את goSite Move. הכלי זמין בכתובת https://isaaac.me/tools/site-move\n\nענו על כמה שאלות והורידו רשימת בדיקות ובריף לבנייה עם AI. הכלי מתכנן גרסה ראשונה לבדיקה מקומית; הוא לא משכפל או מפרסם את האתר. ההודעה חד-פעמית, ולא צורפתם לרשימת דיוור.'
      : 'Thanks for requesting goSite Move. Open your free planner at https://isaaac.me/en/tools/site-move\n\nAnswer a few questions to download your migration checklist and AI build prompt. This tool plans a local first version; it does not automatically clone or publish your website.\n\nYou requested this one-time email. No marketing subscription was added.',
    html: brandedEmail({
      hebrew,
      title: hebrew ? 'התוכנית שלכם ב-goSite Move' : 'Your goSite Move planner',
      paragraphs: hebrew
        ? ['ענו על כמה שאלות וקבלו רשימת בדיקות למעבר ובריף לבנייה עם AI.', 'הכלי מתכנן גרסה ראשונה לבדיקה מקומית בלבד. לא צורפתם לרשימת דיוור.']
        : ['Thanks for requesting goSite Move. Answer a few questions to get your migration checklist and AI build prompt.', 'This tool plans a local first version; it does not automatically clone or publish your site. No marketing subscription was added.'],
      cta: { label: hebrew ? 'לפתיחת goSite Move' : 'Open goSite Move', url: hebrew ? 'https://isaaac.me/tools/site-move' : 'https://isaaac.me/en/tools/site-move' },
    }),
  });
  if (!delivered.ok) return Response.json({ error: 'send_failed' }, { status: 502 });

  console.info('[site-move] tool link sent');
  return Response.json({ ok: true });
}
