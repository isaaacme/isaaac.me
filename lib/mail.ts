/** Minimal Resend helper shared by the booking routes. */

export async function sendMail(input: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  cc?: string[];
}): Promise<{ ok: boolean; id: string | null }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[mail] RESEND_API_KEY is not configured');
    return { ok: false, id: null };
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? 'isaaac.me <onboarding@resend.dev>',
        to: [input.to],
        ...(input.cc?.length ? { cc: input.cc } : {}),
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
        subject: input.subject,
        text: input.text,
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      console.error(`[mail] resend failed: ${res.status} ${body.slice(0, 200)}`);
      return { ok: false, id: null };
    }
    const data = (await res.json().catch(() => null)) as { id?: string } | null;
    return { ok: true, id: data?.id ?? null };
  } catch (err) {
    console.error('[mail] exception', err);
    return { ok: false, id: null };
  }
}

export function ownerEmail() {
  return process.env.CONTACT_TO_EMAIL ?? null;
}
