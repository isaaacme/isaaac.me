/** Minimal Resend helper shared by the booking routes. */

export async function sendMail(input: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  cc?: string[];
  bcc?: string[];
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
        ...(input.bcc?.length ? { bcc: input.bcc } : {}),
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
        subject: input.subject,
        text: input.text,
        ...(input.html ? { html: input.html } : {}),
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

const BRAND_RED = '#c22a10';
const INK = '#1a1a1a';
const FONT = "font-family:-apple-system,'Segoe UI',Arial,sans-serif;";

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * Branded HTML email shell. Inline styles only (email-client safe), correct
 * direction for the locale, brand-red accents matching the site.
 */
export function brandedEmail(input: {
  hebrew: boolean;
  title: string;
  paragraphs: string[];
  cta?: { label: string; url: string };
  footnote?: string;
}): string {
  const dir = input.hebrew ? 'rtl' : 'ltr';
  const align = input.hebrew ? 'right' : 'left';
  const borderSide = input.hebrew ? 'border-right' : 'border-left';
  const paragraphs = input.paragraphs
    .map((p) => `<div style="margin:0 0 14px">${esc(p)}</div>`)
    .join('\n');
  const cta = input.cta
    ? `<div style="margin:24px 0"><a href="${input.cta.url}" style="display:inline-block;background:${BRAND_RED};color:#ffffff;text-decoration:none;padding:12px 28px;border-radius:6px;font-weight:700;font-size:15px">${esc(input.cta.label)}</a></div>
<div style="font-size:12px;color:#888;word-break:break-all;margin-bottom:14px"><a href="${input.cta.url}" style="color:${BRAND_RED}">${input.cta.url}</a></div>`
    : '';
  const footnote = input.footnote
    ? `<div style="${borderSide}:3px solid ${BRAND_RED};padding:10px 14px;margin:18px 0;background:#faf8f6;font-size:13.5px">${esc(input.footnote)}</div>`
    : '';
  return `<!DOCTYPE html>
<html dir="${dir}" lang="${input.hebrew ? 'he' : 'en'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f2ef">
<div style="max-width:560px;margin:0 auto;padding:24px 16px">
  <div style="background:#ffffff;border-radius:10px;padding:32px 28px;${FONT}direction:${dir};text-align:${align};color:${INK};font-size:15px;line-height:1.7">
    <div style="font-size:13px;font-weight:800;letter-spacing:0.5px;color:${BRAND_RED};margin-bottom:20px">isaaac/ai</div>
    <div style="font-size:21px;font-weight:700;margin-bottom:16px">${esc(input.title)}</div>
    ${paragraphs}
    ${cta}
    ${footnote}
    <div style="margin-top:22px">— isaac</div>
  </div>
  <div style="${FONT}text-align:center;font-size:11.5px;color:#999;padding:14px 0;direction:ltr">isaaac.me</div>
</div>
</body>
</html>`;
}
