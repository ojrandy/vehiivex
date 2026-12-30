"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ShipmentStatus } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/form-state";
import { STATUS_NAME, type StopRole } from "@/lib/tracking";
import { createShipmentSchema, editShipmentSchema, removeUpdateSchema, shipmentNoteSchema, updateSchema } from "@/lib/tracking-validators";
import { failed, invalid, isUnique, pick, saved } from "@/server/admin-form";
import { requireAdmin } from "@/server/admin";
import { buildRoute, locate } from "@/server/geo";
import { mailShipment, newNumber, Refused, refreshStatus, routeOf, syncOrder } from "@/server/shipments";

const explain = (e: unknown, values?: Record<string, string>) => failed(e instanceof Refused ? e.message : "Could not save the change.", values);

/** An arrival date means by the end of that day. */
const endOfDay = (day: string) => (day ? new Date(`${day}T23:59:00Z`) : null);

/** A wall-clock time in US Eastern, as typed in a datetime-local field, to the instant it names. */
function eastern(local: string): Date {
  const guess = Date.parse(`${local}Z`);
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(guess).map((p) => [p.type, p.value]));
  const shown = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  return new Date(guess - (shown - guess));
}

const notFoundPlace = (role: StopRole, values: Record<string, string>): FormState => ({
  status: "error",
  message: "A place could not be found on the map.",
  fields: { [role]: "Not found. Try “City, Country”, or add coordinates: Name @ 6.4474, 3.3616" },
  values,
});

function expire(id: string, orderId: string | null) {
  revalidatePath("/admin/shipments/");
  revalidatePath(`/admin/shipments/${id}/`);
  if (orderId) {
    revalidatePath("/admin/orders/");
    revalidatePath(`/admin/orders/${orderId}/`);
  }
}

export async function createShipment(_prev: FormState, formData: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const raw = pick(createShipmentSchema, formData);
  const parsed = createShipmentSchema.safeParse(raw);
  if (!parsed.success) return invalid(parsed.error, raw);
  const d = parsed.data;

  if (d.orderId) {
    const order = await db.order.findUnique({ where: { id: d.orderId }, include: { shipment: { select: { id: true } } } });
    if (!order || !["DEPOSIT_PAID", "PAID", "DISPATCHED"].includes(order.status)) return failed("Only a paid order can be shipped.", raw);
    if (order.shipment) return failed("This order already has a shipment.", raw);
  }
  const built = await buildRoute(d);
  if ("missing" in built) return notFoundPlace(built.missing, raw);
  const origin = built.route.stops[0];

  let shipment;
  for (let attempt = 0; !shipment; attempt++) {
    try {
      shipment = await db.shipment.create({
        data: {
          number: newNumber(),
          orderId: d.orderId,
          customerName: d.customerName,
          customerEmail: d.customerEmail,
          description: d.description,
          mode: d.mode,
          route: built.route,
          eta: endOfDay(d.eta),
          events: { create: { status: "BOOKED", place: origin.place, lat: origin.lat, lng: origin.lng, occurredAt: new Date(), adminEmail: admin.email! } },
        },
      });
    } catch (e) {
      // A taken tracking number is retried; anything else is reported.
      if (!isUnique(e) || attempt >= 3) return failed("Could not create the shipment. Does this order already have one?", raw);
    }
  }
  if (d.notify) await mailShipment(shipment, "tracking is ready", `We have booked the delivery of your ${shipment.description}.`);
  expire(shipment.id, shipment.orderId);
  redirect(`/admin/shipments/${shipment.id}/`);
}

export async function editShipment(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const raw = pick(editShipmentSchema, formData);
  const parsed = editShipmentSchema.safeParse(raw);
  if (!parsed.success) return invalid(parsed.error, raw);
  const d = parsed.data;
  const current = await db.shipment.findUnique({ where: { id: d.id } });
  if (!current) return failed("This shipment no longer exists.");
  // A change of transport changes how the legs are drawn, so nothing is reused then.
  const built = await buildRoute(d, d.mode === current.mode ? { route: routeOf(current), mode: current.mode } : undefined);
  if ("missing" in built) return notFoundPlace(built.missing, raw);
  await db.shipment.update({
    where: { id: d.id },
    data: { customerName: d.customerName, customerEmail: d.customerEmail, description: d.description, mode: d.mode, route: built.route, eta: endOfDay(d.eta) },
  });
  expire(d.id, current.orderId);
  return saved("Shipment saved.");
}

export async function addUpdate(_prev: FormState, formData: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const raw = pick(updateSchema, formData);
  const parsed = updateSchema.safeParse(raw);
  if (!parsed.success) return invalid(parsed.error, raw);
  const d = parsed.data;
  const status = d.status as ShipmentStatus;
  const current = await db.shipment.findUnique({ where: { id: d.id } });
  if (!current) return failed("This shipment no longer exists.", raw);
  const occurredAt = d.when ? eastern(d.when) : new Date();
  if (occurredAt.getTime() > Date.now() + 5 * 60_000) return { status: "error", message: "An update cannot be in the future.", fields: { when: "Choose a time that has passed" }, values: raw };

  // A stop already on the route keeps its position; anything else is looked up. Not found is allowed: the map keeps the last known place.
  const point = routeOf(current).stops.find((s) => s.place.toLowerCase() === d.place.toLowerCase()) ?? (await locate(d.place));

  let shipment;
  try {
    shipment = await db.$transaction(async (tx) => {
      if (current.orderId) await syncOrder(tx, current.orderId, status);
      await tx.shipmentEvent.create({ data: { shipmentId: d.id, status, place: point?.place ?? d.place, lat: point?.lat, lng: point?.lng, note: d.note, occurredAt, adminEmail: admin.email! } });
      if (d.eta) await tx.shipment.update({ where: { id: d.id }, data: { eta: endOfDay(d.eta) } });
      return refreshStatus(tx, d.id);
    });
  } catch (e) {
    return explain(e, raw);
  }
  const sent = d.notify && (await mailShipment(shipment, STATUS_NAME[status].toLowerCase(), `Your ${shipment.description}: ${STATUS_NAME[status]} (${point?.place ?? d.place}).${d.note ? `\n\n${d.note}` : ""}`));
  expire(d.id, current.orderId);
  const notes = [
    "Update posted.",
    point ? "" : "That place was not found on the map, so the marker did not move.",
    d.notify && !sent ? "No email was sent." : "",
  ];
  return saved(notes.filter(Boolean).join(" "));
}

export async function removeUpdate(_prev: FormState, formData: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const parsed = removeUpdateSchema.safeParse(pick(removeUpdateSchema, formData));
  if (!parsed.success) return failed("Could not remove the update.");
  const { id, eventId } = parsed.data;
  try {
    await db.$transaction(async (tx) => {
      if ((await tx.shipmentEvent.count({ where: { shipmentId: id, voidedAt: null } })) <= 1) throw new Refused("A shipment needs at least one update.");
      await tx.shipmentEvent.updateMany({ where: { id: eventId, shipmentId: id, voidedAt: null }, data: { voidedAt: new Date(), voidedBy: admin.email! } });
      await refreshStatus(tx, id);
    });
  } catch (e) {
    return explain(e);
  }
  const s = await db.shipment.findUnique({ where: { id }, select: { orderId: true } });
  expire(id, s?.orderId ?? null);
  return saved(s?.orderId ? "Removed. The order's status was not changed back." : "Removed.");
}

export async function saveShipmentNote(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = shipmentNoteSchema.safeParse(pick(shipmentNoteSchema, formData));
  if (!parsed.success) return failed("The note is too long.");
  await db.shipment.update({ where: { id: parsed.data.id }, data: { adminNote: parsed.data.adminNote } });
  revalidatePath(`/admin/shipments/${parsed.data.id}/`);
  return saved();
}
