import { UNPRICED_DELIVERY } from "@/lib/order-shared";
import "server-only";
import { HISTORY_DAYS, type CategoryStock, type DashboardData } from "@/lib/dashboard-math";
import { db } from "@/lib/db";

const TZ = "America/New_York";
const dayKey = new Intl.DateTimeFormat("en-CA", { timeZone: TZ });
const clockParts = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "numeric", hourCycle: "h23" });
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const GROUPS: Record<string, string> = { SERIES: "Golf carts", INVENTORY: "Cart inventory", ACCESSORY: "Accessories", SEATING: "Seating", SHOP: "Shop" };

/** Everything the dashboard draws, in one round trip. Call only after requireAdmin(). */
export async function dashboardData(): Promise<DashboardData> {
  const now = new Date();
  const today = dayKey.format(now);
  const todayMs = Date.parse(today);
  const since = new Date(now.getTime() - HISTORY_DAYS * 86_400_000);
  const when = (date: Date) => {
    const parts = clockParts.formatToParts(date);
    const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
    return {
      day: HISTORY_DAYS - 1 - Math.round((todayMs - Date.parse(dayKey.format(date))) / 86_400_000),
      weekday: WEEKDAYS.indexOf(part("weekday")),
      hour: Number(part("hour")),
      at: date.getTime(),
    };
  };

  const [orders, leads, products, categories, posts, locations, newOrders, receipts, expiredHolds, newLeads, failedEmails, unpriced] = await Promise.all([
    db.order.findMany({
      where: { createdAt: { gte: since } },
      orderBy: { createdAt: "desc" },
      take: 5000,
      select: { id: true, number: true, name: true, status: true, total: true, amountPaid: true, createdAt: true, items: { select: { name: true, quantity: true } } },
    }),
    db.submission.findMany({
      where: { createdAt: { gte: since } },
      orderBy: { createdAt: "desc" },
      take: 5000,
      select: { id: true, name: true, type: true, status: true, emailSent: true, createdAt: true },
    }),
    db.product.findMany({ select: { categoryId: true, published: true, availability: true, cashPrice: true, factoryPrice: true, salePrice: true, msrp: true, images: true } }),
    db.category.findMany({ select: { id: true, name: true, kind: true } }),
    db.post.count({ where: { published: true } }),
    db.location.count({ where: { active: true } }),
    db.order.count({ where: { status: "NEW" } }),
    db.order.count({ where: { status: "PROOF_SUBMITTED" } }),
    db.order.count({ where: { status: "AWAITING_PAYMENT", holdUntil: { lt: now } } }),
    db.submission.count({ where: { status: "NEW" } }),
    db.submission.count({ where: { emailSent: false, status: "NEW" } }),
    db.order.count({ where: UNPRICED_DELIVERY }),
  ]);

  const stock = new Map<string, CategoryStock>(categories.map((c) => [c.id, { id: c.id, name: c.name, group: GROUPS[c.kind] ?? c.kind, count: 0, value: 0 }]));
  const availability = { AVAILABLE: 0, RESERVED: 0, SOLD: 0 };
  const prices: number[] = [];
  let live = 0;
  let noPrice = 0;
  let noPhoto = 0;
  for (const p of products) {
    const price = p.cashPrice ?? p.factoryPrice ?? p.salePrice ?? p.msrp ?? 0;
    if (!p.published) continue;
    live++;
    availability[p.availability]++;
    if (price > 0) prices.push(price);
    else noPrice++;
    if (!Array.isArray(p.images) || p.images.length === 0) noPhoto++;
    const c = stock.get(p.categoryId);
    if (c) {
      c.count++;
      c.value += price;
    }
  }

  return {
    today,
    orders: orders.map((o) => ({ id: o.id, number: o.number, name: o.name, status: o.status, total: o.total, paid: o.amountPaid, items: o.items.map((i) => ({ name: i.name, qty: i.quantity })), ...when(o.createdAt) })),
    leads: leads.map((l) => ({ id: l.id, name: l.name, type: l.type, status: l.status, emailSent: l.emailSent, ...when(l.createdAt) })),
    stock: [...stock.values()].filter((c) => c.count > 0),
    prices,
    availability,
    health: { live, drafts: products.length - live, noPrice, noPhoto, posts, locations },
    queue: { newOrders, receipts, unpriced, expiredHolds, newLeads, failedEmails },
  };
}
