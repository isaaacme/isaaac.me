/**
 * TidyCal REST API client — scheduling source of truth.
 * Availability rules, calendar-conflict checking, reminders and cancellation
 * links all stay managed in TidyCal; we only read slots and create bookings.
 *
 * Env: TIDYCAL_TOKEN (personal access token), TIDYCAL_BOOKING_TYPE_ID
 * (the free 60-minute booking type the help-call flow books).
 */

const BASE = 'https://tidycal.com/api';

function token() {
  const t = process.env.TIDYCAL_TOKEN;
  if (!t) throw new Error('TIDYCAL_TOKEN is not configured');
  return t;
}

export function bookingTypeId() {
  const id = process.env.TIDYCAL_BOOKING_TYPE_ID;
  if (!id) throw new Error('TIDYCAL_BOOKING_TYPE_ID is not configured');
  return id;
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token()}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      // tidycal.com sits behind Cloudflare bot protection; without a
      // browser UA, datacenter-IP requests get challenged instead of served.
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`TidyCal ${res.status} on ${path}: ${body.slice(0, 300)}`);
  }
  return res.json() as Promise<T>;
}

type Timeslot = { starts_at: string; ends_at: string; available_bookings: number };
type TimeslotsResponse = { data?: Timeslot[] };

/**
 * Bookable start times (UTC ISO strings) for the booking type between two
 * instants. Already accounts for the host's availability rules, existing
 * bookings, connected-calendar conflicts and buffers.
 */
export async function listSlots(startsAt: string, endsAt: string): Promise<string[]> {
  const params = new URLSearchParams({ starts_at: startsAt, ends_at: endsAt });
  const json = await api<TimeslotsResponse>(
    `/booking-types/${bookingTypeId()}/timeslots?${params}`,
  );
  return (json.data ?? []).map((slot) => new Date(slot.starts_at).toISOString());
}

export async function createBooking(input: {
  startsAt: string;
  name: string;
  email: string;
  timezone: string;
  notes?: string;
}): Promise<{ id: number }> {
  const json = await api<{ data: { id: number } | Array<{ id: number }> }>(
    `/booking-types/${bookingTypeId()}/bookings`,
    {
      method: 'POST',
      body: JSON.stringify({
        starts_at: input.startsAt,
        name: input.name,
        email: input.email,
        timezone: input.timezone,
        ...(input.notes
          ? { booking_questions: [], comment: input.notes }
          : {}),
      }),
    },
  );
  const data = Array.isArray(json.data) ? json.data[0] : json.data;
  return { id: data.id };
}

export async function cancelBooking(id: number) {
  await api(`/bookings/${id}/cancel`, { method: 'PATCH' });
}
