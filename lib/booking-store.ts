import { randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, writeFileSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';

/**
 * Tiny JSON-file persistence for the help-calls booking system.
 *
 * Volume is tiny (a few bookings a week) and the app runs as a single Node
 * process, so a write-through in-memory cache with atomic file replacement
 * (write temp + rename) is sufficient and keeps the Docker image free of
 * native modules. The file must live on a persistent volume in production
 * (BOOKING_DB_PATH, /data/help-calls.json on Dokploy).
 */

export type Hold = {
  id: string;
  slotIso: string;
  packageId: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  locale: 'he' | 'en';
  timezone: string;
  createdAt: string;
  expiresAt: string;
};

export type Order = {
  id: string;
  hold: Hold;
  amount: number;
  currency: 'ILS';
  status: 'pending' | 'paid' | 'failed' | 'unpaid-slot-taken';
  paymentUrl: string | null;
  transactionId: string | null;
  documentId: string | null;
  tidycalBookingId: number | null;
  error: string | null;
  createdAt: string;
  paidAt: string | null;
};

export type Credit = {
  token: string;
  email: string;
  name: string;
  remaining: number;
  orderId: string;
  createdAt: string;
  /** Bundle calls expire 2 months after purchase — see the help-calls FAQ. */
  expiresAt: string;
};

type Data = {
  orders: Order[];
  credits: Credit[];
  /** Green Invoice transaction ids already processed — webhook idempotency. */
  processedTransactions: string[];
};

const empty: Data = { orders: [], credits: [], processedTransactions: [] };

const path = process.env.BOOKING_DB_PATH ?? '.data/help-calls.json';

let cache: Data | null = null;

function load(): Data {
  if (cache) return cache;
  try {
    if (existsSync(path)) {
      cache = { ...empty, ...(JSON.parse(readFileSync(path, 'utf8')) as Partial<Data>) };
      return cache!;
    }
  } catch (err) {
    console.error(`[booking-store] failed to read ${path}, starting empty`, err);
  }
  cache = { ...empty };
  return cache;
}

function persist() {
  try {
    mkdirSync(dirname(path), { recursive: true });
    const tmp = `${path}.${process.pid}.tmp`;
    writeFileSync(tmp, JSON.stringify(cache, null, 2));
    renameSync(tmp, path);
  } catch (err) {
    console.error(`[booking-store] failed to persist ${path}`, err);
  }
}

export function token(bytes = 24) {
  return randomBytes(bytes).toString('base64url');
}

export function createOrder(input: Omit<Order, 'id' | 'createdAt' | 'status' | 'paymentUrl' | 'transactionId' | 'documentId' | 'tidycalBookingId' | 'error' | 'paidAt'>): Order {
  const data = load();
  const order: Order = {
    ...input,
    id: token(12),
    status: 'pending',
    paymentUrl: null,
    transactionId: null,
    documentId: null,
    tidycalBookingId: null,
    error: null,
    createdAt: new Date().toISOString(),
    paidAt: null,
  };
  data.orders.push(order);
  persist();
  return order;
}

export function updateOrder(id: string, patch: Partial<Order>) {
  const data = load();
  const order = data.orders.find((o) => o.id === id);
  if (!order) return null;
  Object.assign(order, patch);
  persist();
  return order;
}

export function getOrder(id: string) {
  return load().orders.find((o) => o.id === id) ?? null;
}

export function transactionProcessed(transactionId: string) {
  return load().processedTransactions.includes(transactionId);
}

export function markTransactionProcessed(transactionId: string) {
  const data = load();
  if (!data.processedTransactions.includes(transactionId)) {
    data.processedTransactions.push(transactionId);
    persist();
  }
}

/**
 * Slots currently held by unpaid orders. Expired holds no longer block a
 * slot; they linger in the file harmlessly and get pruned here on read.
 */
export function activeHeldSlots(now = new Date()): string[] {
  const data = load();
  const cutoff = now.toISOString();
  return data.orders
    .filter((o) => o.status === 'pending' && o.hold.expiresAt > cutoff)
    .map((o) => o.hold.slotIso);
}

export function createCredit(input: Omit<Credit, 'token' | 'createdAt' | 'expiresAt'>): Credit {
  const data = load();
  const now = new Date();
  const credit: Credit = {
    ...input,
    token: token(24),
    createdAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + 62 * 24 * 60 * 60 * 1000).toISOString(),
  };
  data.credits.push(credit);
  persist();
  return credit;
}

export function getCredit(creditToken: string) {
  return load().credits.find((c) => c.token === creditToken) ?? null;
}

/** Atomically decrement a credit; returns the updated credit or null when empty/missing. */
export function spendCredit(creditToken: string) {
  const data = load();
  const credit = data.credits.find((c) => c.token === creditToken);
  if (!credit || credit.remaining <= 0) return null;
  credit.remaining -= 1;
  persist();
  return credit;
}
