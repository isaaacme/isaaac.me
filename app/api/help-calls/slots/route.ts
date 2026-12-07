import { listSlots } from '@/lib/tidycal';
import { activeHeldSlots } from '@/lib/booking-store';

/**
 * GET /api/help-calls/slots?from=<iso>&to=<iso>
 * Bookable start times for the help-call booking type, minus slots currently
 * held by unpaid checkout sessions.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const from = new Date(url.searchParams.get('from') ?? '');
  const to = new Date(url.searchParams.get('to') ?? '');
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
    return Response.json({ error: 'invalid_range' }, { status: 422 });
  }
  const spanMs = to.getTime() - from.getTime();
  if (spanMs <= 0 || spanMs > 35 * 24 * 60 * 60 * 1000) {
    return Response.json({ error: 'range_too_wide' }, { status: 422 });
  }
  try {
    const slots = await listSlots(from.toISOString(), to.toISOString());
    const held = new Set(activeHeldSlots());
    return Response.json(
      { slots: slots.filter((s) => !held.has(new Date(s).toISOString())) },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch (err) {
    console.error('[help-calls/slots]', err instanceof Error ? err.message : err);
    return Response.json({ error: 'upstream' }, { status: 502 });
  }
}
