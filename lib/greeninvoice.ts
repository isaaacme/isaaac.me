/**
 * Green Invoice (Morning) API client — payment forms.
 *
 * Auth: OAuth client_credentials against the auth host, Bearer token against
 * the resource API. Keys come from app.greeninvoice.co.il → המשתמש שלי →
 * כלי מפתחים → API Keys (Best plan and up; requires a connected clearing
 * plugin for the payment form to actually charge).
 *
 * Env: GI_KEY_ID, GI_SECRET, GI_ENV ('sandbox' | 'production', default sandbox).
 *
 * Note: /payments/form answers HTTP 201 even on logical failure — success is
 * signalled in the body, not the status code.
 */

const AUTH = {
  sandbox: 'https://api.sandbox.morning.dev',
  production: 'https://api.morning.co',
} as const;

const API = {
  sandbox: 'https://sandbox.d.greeninvoice.co.il/api/v1',
  production: 'https://api.greeninvoice.co.il/api/v1',
} as const;

function env() {
  return process.env.GI_ENV === 'production' ? 'production' : 'sandbox';
}

let cached: { token: string; expiresAt: number } | null = null;

async function accessToken(): Promise<string> {
  if (cached && cached.expiresAt > Date.now() + 5 * 60 * 1000) return cached.token;
  const clientId = process.env.GI_KEY_ID;
  const clientSecret = process.env.GI_SECRET;
  if (!clientId || !clientSecret) throw new Error('GI_KEY_ID / GI_SECRET are not configured');
  const res = await fetch(`${AUTH[env()]}/idp/v1/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', Accept: 'application/json' },
    body: JSON.stringify({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  if (!res.ok) throw new Error(`Green Invoice auth failed: HTTP ${res.status}`);
  const json = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!json.access_token) throw new Error('Green Invoice auth returned no access_token');
  cached = {
    token: json.access_token,
    expiresAt: Date.now() + (json.expires_in ?? 3000) * 1000,
  };
  return cached.token;
}

type PaymentFormInput = {
  /** Total charge in the given currency, VAT inclusive. */
  amount: number;
  description: string;
  clientName: string;
  clientEmail: string;
  /** BCP-47-ish form language: 'he' or 'en'. */
  lang: 'he' | 'en';
  successUrl: string;
  failureUrl: string;
  notifyUrl: string;
  /** Passthrough we read back in the webhook to tie payment → order. */
  externalData: string;
};

export type PaymentFormResult = { url: string; id: string | null };

/** Create a one-off hosted payment page; the customer is redirected to `url`. */
export async function createPaymentForm(input: PaymentFormInput): Promise<PaymentFormResult> {
  const token = await accessToken();
  const pluginId = process.env.GI_PLUGIN_ID;
  const body = {
    // Receipt — the business is VAT-exempt (עוסק פטור), so tax-invoice types
    // are rejected and there is no VAT component in prices at all.
    type: 400,
    ...(pluginId ? { pluginId } : {}),
    amount: input.amount,
    currency: 'ILS',
    vatType: 0, // VAT included in prices.
    lang: input.lang,
    maxPayments: 1,
    description: input.description,
    remarks: input.description,
    income: [{ description: input.description, quantity: 1, price: input.amount, currency: 'ILS', vatType: 0 }],
    client: { name: input.clientName, emails: [input.clientEmail], add: true },
    successUrl: input.successUrl,
    failureUrl: input.failureUrl,
    notifyUrl: input.notifyUrl,
    externalData: input.externalData,
  };
  const res = await fetch(`${API[env()]}/payments/form`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      Accept: 'application/json',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    },
    body: JSON.stringify(body),
  });
  const json = (await res.json().catch(() => ({}))) as {
    url?: string;
    id?: string;
    success?: boolean;
    errorCode?: number;
    errorMessage?: string;
    errorDescription?: string;
  };
  // The endpoint signals logical failure in the body regardless of HTTP status.
  const failure = json.errorMessage ?? json.errorDescription;
  if (!res.ok || json.success === false || (json.errorCode && json.errorCode !== 0) || !json.url) {
    throw new Error(`Green Invoice payment form failed: ${failure ?? `HTTP ${res.status}`}`);
  }
  return { url: json.url, id: json.id ?? null };
}

/** Shape of the POST body Green Invoice sends to notifyUrl after payment. */
export type PaymentWebhook = {
  id?: string;
  document_id?: string | number;
  number?: string | number;
  type?: number;
  external_data?: string;
  transaction_id?: string;
  url?: string;
};
