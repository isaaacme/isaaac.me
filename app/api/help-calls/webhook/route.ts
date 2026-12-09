import { PACKAGES, type PackageId } from '@/lib/help-calls';
import {
  getOrder,
  updateOrder,
  transactionProcessed,
  markTransactionProcessed,
  createCredit,
} from '@/lib/booking-store';
import { createBooking } from '@/lib/tidycal';
import { sendMail, ownerEmail, brandedEmail } from '@/lib/mail';
import type { PaymentWebhook } from '@/lib/greeninvoice';

/**
 * POST /api/help-calls/webhook — Green Invoice notifyUrl target.
 *
 * The payload carries external_data, which we set to the order id when the
 * payment form was created. Order ids are unguessable random tokens, so a
 * valid one in a webhook is itself proof the caller got it from a real
 * payment flow; the transaction id gives idempotency on top.
 */
export async function POST(request: Request) {
  let body: PaymentWebhook;
  try {
    body = (await request.json()) as PaymentWebhook;
  } catch {
    return Response.json({ error: 'invalid_json' }, { status: 400 });
  }

  const orderId = typeof body.external_data === 'string' ? body.external_data : '';
  const transactionId = typeof body.transaction_id === 'string' ? body.transaction_id : '';
  const order = orderId ? getOrder(orderId) : null;

  if (!order) {
    console.warn('[help-calls/webhook] unknown order', { orderId: orderId.slice(0, 6) });
    // 200 so Green Invoice does not retry forever on a stale/test notification.
    return Response.json({ ok: true });
  }
  if (transactionId && transactionProcessed(transactionId)) {
    return Response.json({ ok: true });
  }
  if (order.status === 'paid') {
    if (transactionId) markTransactionProcessed(transactionId);
    return Response.json({ ok: true });
  }

  const hold = order.hold;
  const pkg = PACKAGES[hold.packageId as PackageId];

  // Payment confirmed — now book the held slot in TidyCal.
  try {
    const booking = await createBooking({
      startsAt: hold.slotIso,
      name: hold.name,
      email: hold.email,
      timezone: hold.timezone || 'Asia/Jerusalem',
      notes: hold.notes || undefined,
    });
    updateOrder(order.id, {
      status: 'paid',
      transactionId: transactionId || null,
      documentId: body.document_id != null ? String(body.document_id) : null,
      tidycalBookingId: booking.id,
      paidAt: new Date().toISOString(),
    });
    if (transactionId) markTransactionProcessed(transactionId);

    // Bundle purchases mint a redeemable credit link for the remaining calls.
    const remaining = pkg ? pkg.calls - 1 : 0;
    if (remaining > 0) {
      const credit = createCredit({
        email: hold.email,
        name: hold.name,
        remaining,
        orderId: order.id,
      });
      const base = process.env.SITE_BASE_URL ?? 'https://isaaac.me';
      const prefix = hold.locale === 'en' ? '/en' : '';
      const link = `${base}${prefix}/services/help-calls/use?token=${credit.token}`;
      const hebrew = hold.locale !== 'en';
      await sendMail({
        to: hold.email,
        subject: hebrew ? 'הקישור לתיאום יתר השיחות שלך — isaaac.me' : 'Your link for booking the rest of your calls — isaaac.me',
        text: hebrew
          ? `היי ${hold.name},\n\nתודה! התשלום עבר והשיחה הראשונה נקבעה.\n\nנשארו לך ${remaining} שיחות בתשלום, בתוקף לחודשיים. לתיאום כל אחת מהן, בכל זמן שנוח לך:\n${link}\n\nהקישור אישי — שמור עליו. הוא יעבוד עד שניצלת את כל השיחות.\n\n— isaac`
          : `Hi ${hold.name},\n\nThanks! Payment went through and your first call is booked.\n\nYou have ${remaining} pre-paid calls left, valid for two months. Book each one whenever suits you here:\n${link}\n\nThis link is personal — keep it safe. It works until you've used all your calls.\n\n— isaac`,
        html: brandedEmail(
          hebrew
            ? {
                hebrew: true,
                title: 'התשלום עבר — והשיחה הראשונה נקבעה',
                paragraphs: [
                  `היי ${hold.name},`,
                  `תודה! נשארו לך ${remaining} שיחות בתשלום, בתוקף לחודשיים. בכל פעם שתרצה לתאם את הבאה — הקישור האישי שלך כאן למטה.`,
                ],
                cta: { label: 'תיאום שיחה', url: link },
                footnote: 'הקישור אישי — שווה לשמור אותו. הוא ימשיך לעבוד עד שניצלת את כל השיחות.',
              }
            : {
                hebrew: false,
                title: 'Payment received — first call booked',
                paragraphs: [
                  `Hi ${hold.name},`,
                  `Thanks! You have ${remaining} pre-paid calls left, valid for two months. Whenever you want to book the next one, your personal link is below.`,
                ],
                cta: { label: 'Book a call', url: link },
                footnote: "The link is personal — keep it safe. It works until you've used all your calls.",
              },
        ),
      });
    }

    const owner = ownerEmail();
    if (owner) {
      await sendMail({
        to: owner,
        subject: `Paid booking: ${hold.name} — ${hold.slotIso}`,
        text: `Order ${order.id}\nPackage: ${hold.packageId}\nSlot: ${hold.slotIso}\nName: ${hold.name}\nEmail: ${hold.email}\nPhone: ${hold.phone}\nTidyCal booking: ${booking.id}\nTransaction: ${transactionId}\nNotes: ${hold.notes}`,
        replyTo: hold.email,
      });
    }
    console.log(`[help-calls/webhook] order ${order.id} paid and booked`);
  } catch (err) {
    // The client paid but the slot could not be booked (taken in the meantime,
    // or a TidyCal outage). Flag for manual refund/rebook and alert the owner.
    console.error('[help-calls/webhook] booking after payment failed', err instanceof Error ? err.message : err);
    updateOrder(order.id, {
      status: 'unpaid-slot-taken',
      error: err instanceof Error ? err.message.slice(0, 300) : 'booking_failed',
    });
    if (transactionId) markTransactionProcessed(transactionId);
    const owner = ownerEmail();
    if (owner) {
      await sendMail({
        to: owner,
        subject: `ACTION NEEDED: paid but unbooked — ${hold.name}`,
        text: `Order ${order.id} was paid but the TidyCal booking failed.\nSlot: ${hold.slotIso}\nName: ${hold.name}\nEmail: ${hold.email}\nPhone: ${hold.phone}\nError: ${err instanceof Error ? err.message : String(err)}\n\nRebook manually or refund.`,
      });
    }
  }

  return Response.json({ ok: true });
}
