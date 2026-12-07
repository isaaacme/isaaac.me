import { PACKAGES, type PackageId } from '@/lib/help-calls';
import { sendMail, ownerEmail } from '@/lib/mail';

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => t > now - RATE_WINDOW_MS);
  if (list.length >= RATE_LIMIT) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  return false;
}

const clean = (v: unknown, max: number) =>
  (typeof v === 'string' ? v : '').replace(/\s+/g, ' ').trim().slice(0, max);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/help-calls/request — interim manual booking flow.
 * Validates the package/time/details and emails the owner, who coordinates
 * scheduling and payment manually. No TidyCal, no Green Invoice yet.
 */
export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (isRateLimited(ip)) return Response.json({ error: 'rate_limited' }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: 'invalid_json' }, { status: 400 });
  }

  const packageId = clean(body.packageId, 20) as PackageId;
  const pkg = PACKAGES[packageId];
  const date = clean(body.date, 20);
  const timeWindow = clean(body.window, 20);
  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const notes = clean(body.notes, 1000);
  const locale = body.locale === 'en' ? 'en' : 'he';

  if (!pkg) return Response.json({ error: 'unknown_package' }, { status: 422 });
  if (!name || !emailPattern.test(email)) {
    return Response.json({ error: 'invalid_details' }, { status: 422 });
  }

  const owner = ownerEmail();
  if (!owner) {
    console.error('[help-calls/request] CONTACT_TO_EMAIL is not configured');
    return Response.json({ error: 'server_error' }, { status: 500 });
  }

  const windowLabels: Record<string, string> =
    locale === 'en'
      ? { any: 'flexible', morning: 'morning', noon: 'afternoon', evening: 'evening' }
      : { any: 'גמיש/ת', morning: 'בוקר', noon: 'צהריים', evening: 'ערב' };

  const result = await sendMail({
    to: owner,
    cc: ['holla@isaaac.me'],
    replyTo: email,
    subject: `Help call request: ${name} — ${pkg[locale].name}`,
    text: [
      `Package: ${pkg[locale].name} (₪${pkg.price})`,
      `Preferred day: ${date || '—'}`,
      `Time of day: ${windowLabels[timeWindow] ?? timeWindow ?? '—'}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || '—'}`,
      `Locale: ${locale}`,
      `Notes: ${notes || '—'}`,
    ].join('\n'),
  });

  if (!result.ok) return Response.json({ error: 'send_failed' }, { status: 502 });
  console.log(`[help-calls/request] sent for ${email.split('@')[1] ?? '?'} package ${packageId}`);
  return Response.json({ ok: true });
}
