import { getOrder } from '@/lib/booking-store';

/**
 * GET /api/help-calls/order?id=<orderId>
 * Polled by the payment return page. The order id is an unguessable token
 * minted at checkout, so it doubles as the authorization secret.
 */
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get('id') ?? '';
  const order = id ? getOrder(id) : null;
  if (!order) return Response.json({ error: 'not_found' }, { status: 404 });
  return Response.json(
    {
      status: order.status,
      slotIso: order.hold.slotIso,
      packageId: order.hold.packageId,
      locale: order.hold.locale,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
