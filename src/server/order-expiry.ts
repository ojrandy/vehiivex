import "server-only";
import { db } from "@/lib/db";

/**
 * Cancels orders whose hold ran out with nothing paid and no receipt waiting, and frees their single units.
 * Run wherever a stale reservation would matter (no cron job). `holdUntil` is kept: it marks the order as expired.
 */
export async function releaseExpired(): Promise<void> {
  const where = { status: "AWAITING_PAYMENT" as const, amountPaid: 0, holdUntil: { lt: new Date() } };
  const stale = await db.order.findMany({ where, select: { id: true }, take: 50 });
  for (const { id } of stale) {
    await db.$transaction(async (tx) => {
      // Conditional: a receipt uploaded a moment ago keeps the order.
      const cancelled = await tx.order.updateMany({ where: { ...where, id }, data: { status: "CANCELLED" } });
      if (cancelled.count === 0) return;
      const items = await tx.orderItem.findMany({ where: { orderId: id, oneOff: true }, select: { productId: true } });
      const ids = items.flatMap((i) => (i.productId ? [i.productId] : []));
      await tx.product.updateMany({ where: { id: { in: ids }, availability: "RESERVED" }, data: { availability: "AVAILABLE" } });
    });
  }
}
