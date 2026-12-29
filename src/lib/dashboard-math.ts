/** Dashboard data shapes and the pure maths over them. Shared by the server loader and the browser. */

export const HISTORY_DAYS = 730;
/** The brush and presets reach back this far; the other half of the history feeds "previous period". */
export const VIEW_DAYS = 365;

export type OrderRow = {
  id: string;
  number: string;
  name: string;
  status: string;
  total: number;
  paid: number;
  /** day index, HISTORY_DAYS - 1 is today (New York) */
  day: number;
  weekday: number;
  hour: number;
  at: number;
  items: { name: string; qty: number }[];
};

export type LeadRow = {
  id: string;
  name: string;
  type: string;
  status: string;
  emailSent: boolean;
  day: number;
  weekday: number;
  hour: number;
  at: number;
};

export type CategoryStock = { id: string; name: string; group: string; count: number; value: number };

export type DashboardData = {
  /** yyyy-mm-dd of today in New York */
  today: string;
  orders: OrderRow[];
  leads: LeadRow[];
  stock: CategoryStock[];
  prices: number[];
  availability: { AVAILABLE: number; RESERVED: number; SOLD: number };
  health: { live: number; drafts: number; noPrice: number; noPhoto: number; posts: number; locations: number };
  queue: { newOrders: number; receipts: number; unpriced: number; expiredHolds: number; newLeads: number; failedEmails: number };
};

export type Range = [number, number]; // inclusive day indexes
export type Filters = { status?: string; type?: string; slot?: { weekday: number; hour: number } };

export const inRange = (day: number, [a, b]: Range) => day >= a && day <= b;
export const previousRange = ([a, b]: Range): Range => [a - (b - a + 1), a - 1];

const inSlot = (r: { weekday: number; hour: number }, slot: Filters["slot"]) => !slot || (r.weekday === slot.weekday && Math.floor(r.hour / 2) === slot.hour);

export const filterOrders = (rows: OrderRow[], range: Range, f: Filters) =>
  rows.filter((o) => inRange(o.day, range) && (!f.status || o.status === f.status) && inSlot(o, f.slot));

export const filterLeads = (rows: LeadRow[], range: Range, f: Filters) =>
  rows.filter((l) => inRange(l.day, range) && l.status !== "SPAM" && (!f.type || l.type === f.type) && inSlot(l, f.slot));

export type Metric = "booked" | "collected" | "orders" | "leads";

export const METRICS: Record<Metric, { label: string; money: boolean }> = {
  booked: { label: "Booked value", money: true },
  collected: { label: "Collected", money: true },
  orders: { label: "Orders", money: false },
  leads: { label: "Leads", money: false },
};

/** One number per day of the range for a metric. Cancelled orders never count as business. */
export function daily(metric: Metric, orders: OrderRow[], leads: LeadRow[], [a, b]: Range): number[] {
  const out = new Array<number>(b - a + 1).fill(0);
  const add = (day: number, v: number) => {
    if (day >= a && day <= b) out[day - a] += v;
  };
  if (metric === "leads") leads.forEach((l) => add(l.day, 1));
  else for (const o of orders) if (o.status !== "CANCELLED") add(o.day, metric === "orders" ? 1 : metric === "booked" ? o.total : o.paid);
  return out;
}

export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** Percentage change, or null when there is nothing to compare with. */
export const change = (now: number, before: number) => (before === 0 ? null : Math.round(((now - before) / before) * 100));

export type Grain = "day" | "week" | "month";
export const grainFor = (days: number): Grain => (days <= 62 ? "day" : days <= 190 ? "week" : "month");

const dayMs = 86_400_000;
export const dateOf = (today: string, day: number) => new Date(Date.parse(`${today}T00:00:00Z`) - (HISTORY_DAYS - 1 - day) * dayMs);

const short = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const month = new Intl.DateTimeFormat("en-US", { month: "short", year: "2-digit", timeZone: "UTC" });
export const dayText = (today: string, day: number) => short.format(dateOf(today, day));

export type Bucket = { from: number; to: number; label: string };

export function buckets(today: string, [a, b]: Range, grain: Grain): Bucket[] {
  const out: Bucket[] = [];
  for (let d = a; d <= b; d++) {
    const date = dateOf(today, d);
    const last = out.at(-1);
    const same = last && (grain === "week" ? d - last.from < 7 : grain === "month" && dateOf(today, last.from).getUTCMonth() === date.getUTCMonth());
    if (same) last.to = d;
    else out.push({ from: d, to: d, label: grain === "month" ? month.format(date) : short.format(date) });
  }
  return out;
}

export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
export const usdShort = (n: number) => `$${compact.format(n)}`;
export const nice = (s: string) => (s ? s.charAt(0) + s.slice(1).toLowerCase().replaceAll("_", " ") : s);
