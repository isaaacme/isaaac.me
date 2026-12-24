import { ownerEmail, sendMail } from '@/lib/mail';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Best-effort per-instance rate limit.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => t > now - RATE_WINDOW_MS);
  const limited = list.length >= RATE_LIMIT;
  if (!limited) list.push(now);
  hits.set(ip, list);
  return limited;
}

// Never log full PII: email domains only.
const log = (event: string, details: Record<string, unknown> = {}) =>
  console.log(`[subscribe] ${event} ${JSON.stringify(details)}`);
const error = (event: string, details: Record<string, unknown> = {}) =>
  console.error(`[subscribe] ${event} ${JSON.stringify(details)}`);

const clean = (v: unknown, max: number) =>
  (typeof v === 'string' ? v : '').replace(/\s+/g, ' ').trim().slice(0, max);

// Adds the address to Resend Contacts (and the blog segment when configured),
// so broadcasts can go out from Resend. An existing contact counts as success.
async function addContact(apiKey: string, email: string) {
  const segmentId = process.env.RESEND_SEGMENT_ID;
  const res = await fetch('https://api.resend.com/contacts', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email,
      unsubscribed: false,
      ...(segmentId ? { segments: [{ id: segmentId }] } : {}),
    }),
  });
  if (res.ok || res.status === 409) return true;
  error('contact_failed', { status: res.status, body: (await res.text().catch(() => '')).slice(0, 300) });
  return false;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown';

  try {
    if (isRateLimited(ip)) return Response.json({ error: 'rate_limited' }, { status: 429 });

    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: 'invalid_body' }, { status: 400 });
    }

    // Honeypot: bots that fill the hidden field get a silent ok.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      log('honeypot', { ip });
      return Response.json({ ok: true });
    }

    const email = clean(body.email, 254).toLowerCase();
    const page = clean(body.page, 200);
    const locale = body.locale === 'en' ? 'en' : 'he';
    if (!emailPattern.test(email)) return Response.json({ error: 'invalid_email' }, { status: 422 });

    const apiKey = process.env.RESEND_API_KEY;
    const to = ownerEmail();
    if (!apiKey) {
      error('not_configured');
      return Response.json({ error: 'not_configured' }, { status: 500 });
    }

    const emailDomain = email.slice(email.lastIndexOf('@') + 1);
    const [stored, notified] = await Promise.all([
      addContact(apiKey, email),
      to
        ? sendMail({
            to,
            replyTo: email,
            subject: `New blog subscriber — isaaac.me`,
            text: [`Email: ${email}`, `Page: ${page || '-'}`, `Locale: ${locale}`].join('\n'),
          }).then((r) => r.ok)
        : Promise.resolve(false),
    ]);

    log('received', { ip, emailDomain, locale, page, stored, notified });
    if (!stored && !notified) return Response.json({ error: 'send_failed' }, { status: 502 });
    return Response.json({ ok: true });
  } catch (e) {
    error('unhandled_exception', { ip, message: e instanceof Error ? e.message : String(e) });
    return Response.json({ error: 'server_error' }, { status: 500 });
  }
}
