import { PACKAGES, HOLD_MINUTES, type PackageId } from '@/lib/help-calls';
import { createOrder, updateOrder, activeHeldSlots } from '@/lib/booking-store';
import { listSlots } from '@/lib/tidycal';
import { createPaymentForm } from '@/lib/greeninvoice';

const RATE_LIMIT = 8;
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

function siteBase(request: Request) {
  return process.env.SITE_BASE_URL ?? new URL(request.url).origin;
}

/**
 * POST /api/help-calls/checkout
 * Body: { packageId, slot, name, email, phone, notes, locale, timezone }
 * Holds the slot, creates a Green Invoice payment page for it, and returns
 * the URL the client must be redirected to. The booking is only created in
 * TidyCal once the payment webhook arrives.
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
  const slot = new Date(typeof body.slot === 'string' ? body.slot : '');
  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const notes = clean(body.notes, 1000);
  const locale = body.locale === 'en' ? 'en' : 'he';
  const timezone = clean(body.timezone, 60) || 'Asia/Jerusalem';

  if (!pkg) return Response.json({ error: 'unknown_package' }, { status: 422 });
  if (Number.isNaN(slot.getTime())) return Response.json({ error: 'invalid_slot' }, { status: 422 });
  if (!name || !emailPattern.test(email)) {
    return Response.json({ error: 'invalid_details' }, { status: 422 });
  }

  const slotIso = slot.toISOString();
  if (activeHeldSlots().includes(slotIso)) {
    return Response.json({ error: 'slot_held' }, { status: 409 });
  }

  // Confirm the slot is genuinely bookable before taking money for it.
  try {
    const window = 2 * 60 * 60 * 1000;
    const slots = await listSlots(
      new Date(slot.getTime() - window).toISOString(),
      new Date(slot.getTime() + window).toISOString(),
    );
    if (!slots.map((s) => new Date(s).toISOString()).includes(slotIso)) {
      return Response.json({ error: 'slot_unavailable' }, { status: 409 });
    }
  } catch (err) {
    console.error('[help-calls/checkout] availability check failed', err instanceof Error ? err.message : err);
    return Response.json({ error: 'upstream' }, { status: 502 });
  }

  const now = new Date();
  const order = createOrder({
    amount: pkg.price,
    currency: 'ILS',
    hold: {
      id: '',
      slotIso,
      packageId,
      name,
      email,
      phone,
      notes,
      locale,
      timezone,
      createdAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + HOLD_MINUTES * 60 * 1000).toISOString(),
    },
  });

  const base = siteBase(request);
  const prefix = locale === 'en' ? '/en' : '';
  try {
    const form = await createPaymentForm({
      amount: pkg.price,
      description: pkg.he.incomeDescription,
      clientName: name,
      clientEmail: email,
      lang: locale,
      successUrl: `${base}${prefix}/services/help-calls/return?order=${order.id}&status=success`,
      failureUrl: `${base}${prefix}/services/help-calls/return?order=${order.id}&status=failed`,
      notifyUrl: `${base}/api/help-calls/webhook`,
      externalData: order.id,
    });
    updateOrder(order.id, { paymentUrl: form.url });
    console.log(`[help-calls/checkout] order ${order.id} created for slot ${slotIso}`);
    return Response.json({ paymentUrl: form.url });
  } catch (err) {
    console.error('[help-calls/checkout] payment form failed', err instanceof Error ? err.message : err);
    updateOrder(order.id, { status: 'failed', error: 'payment_form_creation' });
    return Response.json({ error: 'payment_upstream' }, { status: 502 });
  }
}
