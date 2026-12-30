import "server-only";
import { randomInt } from "node:crypto";
import type { Prisma, ShipmentStatus } from "@/generated/prisma/client";
import { SITE_NAME, SITE_URL } from "@/lib/brand";
import { db } from "@/lib/db";
import { NUMBER_ALPHABET, NUMBER_PREFIX, type Route } from "@/lib/tracking";
import { confirm } from "@/server/mail";

export const newNumber = () => NUMBER_PREFIX + Array.from({ length: 6 }, () => NUMBER_ALPHABET[randomInt(NUMBER_ALPHABET.length)]).join("");

export const trackPath = (number: string) => `/track/${number}/`;

export const routeOf = (s: { route: Prisma.JsonValue }) => s.route as unknown as Route;

/** Plain email to the customer; a failure never undoes the database write. */
export async function mailShipment(s: { number: string; customerName: string; customerEmail: string | null }, subject: string, body: string) {
  if (!s.customerEmail) return false;
  return confirm(s.customerEmail, `${SITE_NAME} shipment ${s.number}: ${subject}`, `Hi ${s.customerName},\n\n${body}\n\nTrack your delivery: ${SITE_URL}${trackPath(s.number)}\nTracking number: ${s.number}\n\n${SITE_NAME}`);
}

/** A refusal whose message is safe to show the admin. */
export class Refused extends Error {}

/** Marks the single units on an order (a specific used vehicle) as sold or free again. */
export async function setAvailability(tx: Prisma.TransactionClient, orderId: string, availability: "AVAILABLE" | "SOLD") {
  const items = await tx.orderItem.findMany({ where: { orderId, oneOff: true }, select: { productId: true } });
  await tx.product.updateMany({ where: { id: { in: items.flatMap((i) => (i.productId ? [i.productId] : [])) } }, data: { availability } });
}

/**
 * A movement update on an order's shipment moves the order too, so staff record it once.
 * The order's own rules still apply: nothing leaves unpaid without the override on the order page.
 */
export async function syncOrder(tx: Prisma.TransactionClient, orderId: string, status: ShipmentStatus) {
  if (["BOOKED", "ON_HOLD", "DELAYED", "CANCELLED"].includes(status)) return;
  const order = await tx.order.findUniqueOrThrow({ where: { id: orderId } });
  if (order.status === "DELIVERED") return;
  if (order.status !== "DISPATCHED") {
    if (order.status === "DEPOSIT_PAID") throw new Refused("A balance is still due on the order. Mark it dispatched on the order page first.");
    if (order.status !== "PAID") throw new Refused("The order is not paid yet, or was cancelled.");
    if (order.fulfilment === "DELIVERY" && !order.deliverySet) throw new Refused("Set the delivery fee on the order first (0 if delivery is free).");
    await setAvailability(tx, orderId, "SOLD");
  }
  await tx.order.update({ where: { id: orderId, status: order.status }, data: { status: status === "DELIVERED" ? "DELIVERED" : "DISPATCHED", holdUntil: null } });
}

/** The current status is always the newest update that was not removed. */
export async function refreshStatus(tx: Prisma.TransactionClient, shipmentId: string) {
  const latest = await tx.shipmentEvent.findFirst({ where: { shipmentId, voidedAt: null }, orderBy: [{ occurredAt: "desc" }, { createdAt: "desc" }] });
  return tx.shipment.update({ where: { id: shipmentId }, data: { status: latest?.status ?? "BOOKED" } });
}

/** The order page marked the order delivered or cancelled: record the same on its shipment. */
export async function closeShipment(tx: Prisma.TransactionClient, orderId: string, status: "DELIVERED" | "CANCELLED", adminEmail: string) {
  const s = await tx.shipment.findUnique({ where: { orderId } });
  if (!s || s.status === status) return;
  const { stops } = routeOf(s);
  const last = status === "DELIVERED" ? stops[stops.length - 1] : await tx.shipmentEvent.findFirst({ where: { shipmentId: s.id, voidedAt: null }, orderBy: { occurredAt: "desc" } });
  await tx.shipmentEvent.create({ data: { shipmentId: s.id, status, place: last?.place ?? stops[0].place, lat: last?.lat, lng: last?.lng, occurredAt: new Date(), adminEmail } });
  await refreshStatus(tx, s.id);
}

/** What the public tracking page may show: no email, address, price or internal note ever leaves here. */
export async function findShipment(number: string) {
  return db.shipment.findUnique({
    where: { number },
    select: {
      number: true,
      customerName: true,
      description: true,
      mode: true,
      route: true,
      status: true,
      eta: true,
      events: { where: { voidedAt: null }, orderBy: [{ occurredAt: "asc" }, { createdAt: "asc" }], select: { id: true, status: true, place: true, lat: true, lng: true, note: true, occurredAt: true } },
    },
  });
}
