import { parsePhoneNumberWithError } from 'libphonenumber-js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Best-effort per-instance rate limit (a Worker instance resets this map).
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const list = (hits.get(ip) ?? []).filter((t) => t > windowStart);
  if (list.length >= RATE_LIMIT) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  return false;
}

const labels: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  help: 'Needs help with',
  message: 'Message',
  site: 'Site',
  page: 'Page',
  locale: 'Locale',
};

// Structured logs — visible in `vinext dev` output and `wrangler tail` in production.
// Never log secrets or full PII: email domains and field lengths only.
const log = (event: string, details: Record<string, unknown> = {}) =>
  console.log(`[leads] ${event} ${JSON.stringify(details)}`);
const warn = (event: string, details: Record<string, unknown> = {}) =>
  console.warn(`[leads] ${event} ${JSON.stringify(details)}`);
const error = (event: string, details: Record<string, unknown> = {}) =>
  console.error(`[leads] ${event} ${JSON.stringify(details)}`);

// Single-line fields: whitespace collapsed so nothing breaks the mail subject.
const clean = (v: unknown, max: number) =>
  (typeof v === 'string' ? v : '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

// Multi-line fields keep line breaks.
const cleanBlock = (v: unknown, max: number) =>
  (typeof v === 'string' ? v : '')
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max);

type DnsJson = { Status?: number; Answer?: { type: number }[] };

async function dnsHas(name: string, type: 'MX' | 'A') {
  const res = await fetch(
    `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`,
    { headers: { accept: 'application/dns-json' } },
  );
  if (!res.ok) return null;
  const data = (await res.json()) as DnsJson;
  const rrtype = type === 'MX' ? 15 : 1;
  return Boolean(data.Answer?.some((r) => r.type === rrtype));
}

// RFC 5321: an MX record means the domain accepts mail; with none, an A record is the fallback.
// Returns false only on a definitive "no mail route" — DNS trouble never blocks a lead.
async function domainAcceptsMail(domain: string) {
  try {
    const mx = await dnsHas(domain, 'MX');
    if (mx) return true;
    const a = await dnsHas(domain, 'A');
    if (a === null && mx === null) {
      warn('email_mx_lookup_failed', { domain });
      return true;
    }
    if (!a) warn('email_domain_no_mail_route', { domain });
    return Boolean(a);
  } catch (e) {
    warn('email_mx_lookup_error', { domain, message: e instanceof Error ? e.message : String(e) });
    return true;
  }
}

export async function POST(request: Request) {
  const ip =
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown';

  try {
    if (isRateLimited(ip)) {
      warn('rate_limited', { ip });
      return Response.json({ error: 'rate_limited' }, { status: 429 });
    }

    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      warn('invalid_body', { ip });
      return Response.json({ error: 'invalid_body' }, { status: 400 });
    }

    // Honeypot: bots that fill the hidden field get a silent ok.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      log('honeypot', { ip });
      return Response.json({ ok: true });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 254);
    const message = cleanBlock(body.message, 4000);
    const help = clean(body.help, 140);
    const site = clean(body.site, 200);
    const page = clean(body.page, 200);
    const locale = body.locale === 'en' ? 'en' : 'he';
    const emailDomain = email.slice(email.lastIndexOf('@') + 1);

    log('received', {
      ip,
      kind: clean(body.kind, 20) || 'full',
      locale,
      nameLen: name.length,
      emailDomain,
      hasPhone: typeof body.phone === 'string' && body.phone.trim() !== '',
      help,
      hasSite: Boolean(site),
      page,
      messageLen: message.length,
    });

    if (!name || !emailPattern.test(email)) {
      warn('invalid_fields', { ip, hasName: name.length > 0, emailOk: emailPattern.test(email), emailDomain });
      return Response.json({ error: 'invalid_fields' }, { status: 422 });
    }

    // Phone is optional; when filled, validate against IL + international formats.
    let phone = '';
    const rawPhone = clean(body.phone, 40);
    if (rawPhone) {
      let parsed;
      try {
        parsed = parsePhoneNumberWithError(rawPhone, 'IL');
      } catch {
        parsed = undefined;
      }
      if (!parsed?.isPossible()) {
        warn('invalid_phone', { ip });
        return Response.json({ error: 'invalid_phone' }, { status: 422 });
      }
      phone = parsed.number; // E.164
    }

    if (!emailDomain || !(await domainAcceptsMail(emailDomain))) {
      warn('invalid_email_domain', { ip, emailDomain });
      return Response.json({ error: 'invalid_email_domain' }, { status: 422 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !to) {
      error('not_configured', { hasKey: Boolean(apiKey), hasTo: Boolean(to) });
      return Response.json({ error: 'not_configured' }, { status: 500 });
    }

    const lines = Object.entries({ name, email, phone, site, page, help, message, locale })
      .filter(([, value]) => value)
      .map(([key, value]) => `${labels[key]}: ${value}`)
      .join('\n');

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? 'isaaac.me <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: `New contact from ${name} — isaaac.me`,
        text: lines,
      }),
    });

    if (!response.ok) {
      const resendBody = await response.text().catch(() => '');
      error('resend_failed', { ip, status: response.status, resendBody: resendBody.slice(0, 300) });
      return Response.json({ error: 'send_failed' }, { status: 502 });
    }

    const resendData = (await response.json().catch(() => null)) as { id?: string } | null;
    log('sent', { ip, resendId: resendData?.id ?? null, hasPhone: Boolean(phone), help });
    return Response.json({ ok: true });
  } catch (e) {
    error('unhandled_exception', { ip, message: e instanceof Error ? e.message : String(e) });
    return Response.json({ error: 'server_error' }, { status: 500 });
  }
}
