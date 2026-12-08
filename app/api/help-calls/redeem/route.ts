import { getCredit, spendCredit } from '@/lib/booking-store';
import { createBooking, listSlots } from '@/lib/tidycal';
import { sendMail, ownerEmail } from '@/lib/mail';

const RATE_LIMIT = 10;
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

/**
 * GET /api/help-calls/redeem?token=<token>
 * Public state for the bundle redemption page. The token is the secret.
 */
export async function GET(request: Request) {
  const creditToken = new URL(request.url).searchParams.get('token') ?? '';
  const credit = creditToken ? getCredit(creditToken) : null;
  if (!credit) return Response.json({ error: 'not_found' }, { status: 404 });
  return Response.json(
    { remaining: credit.remaining, name: credit.name, expiresAt: credit.expiresAt },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}

/**
 * POST /api/help-calls/redeem
 * Body: { token, slot, timezone, notes } — book one pre-paid bundle call.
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

  const creditToken = typeof body.token === 'string' ? body.token : '';
  const slot = new Date(typeof body.slot === 'string' ? body.slot : '');
  const timezone = (typeof body.timezone === 'string' ? body.timezone : '').slice(0, 60) || 'Asia/Jerusalem';
  const notes = (typeof body.notes === 'string' ? body.notes : '').slice(0, 1000);

  const credit = creditToken ? getCredit(creditToken) : null;
  if (!credit) return Response.json({ error: 'not_found' }, { status: 404 });
  if (credit.expiresAt < new Date().toISOString()) {
    return Response.json({ error: 'expired' }, { status: 409 });
  }
  if (credit.remaining <= 0) return Response.json({ error: 'no_credits' }, { status: 409 });
  if (Number.isNaN(slot.getTime())) return Response.json({ error: 'invalid_slot' }, { status: 422 });

  const slotIso = slot.toISOString();

  // Confirm the slot is still bookable before spending a credit on it.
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
    console.error('[help-calls/redeem] availability check failed', err instanceof Error ? err.message : err);
    return Response.json({ error: 'upstream' }, { status: 502 });
  }

  try {
    await createBooking({
      startsAt: slotIso,
      name: credit.name,
      email: credit.email,
      timezone,
      notes: notes || undefined,
    });
  } catch (err) {
    console.error('[help-calls/redeem] booking failed', err instanceof Error ? err.message : err);
    return Response.json({ error: 'booking_failed' }, { status: 502 });
  }

  const updated = spendCredit(creditToken);
  const owner = ownerEmail();
  if (owner) {
    await sendMail({
      to: owner,
      subject: `Bundle call booked: ${credit.name} — ${slotIso}`,
      text: `${credit.name} (${credit.email}) booked a bundle call at ${slotIso}.\nRemaining credits after this one: ${updated?.remaining ?? '?'}\nNotes: ${notes}`,
      replyTo: credit.email,
    });
  }
  console.log(`[help-calls/redeem] credit spent for ${credit.email}, remaining ${updated?.remaining}`);
  return Response.json({ ok: true, remaining: updated?.remaining ?? 0 });
}
