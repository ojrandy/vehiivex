/** Zod schemas for shipment tracking (docs/11). */
import { z } from "zod";
import { STATUSES } from "./tracking";

const id = z.string().min(1).max(40);
const blank = (max: number) => z.string().trim().max(max).default("").transform((s) => (s === "" ? null : s));
const place = z.string().trim().min(2, "Enter a city and country").max(160);
const day = z.union([z.literal(""), z.iso.date("Choose a date")]).default("");
const checkbox = z.preprocess((v) => v === "on" || v === "true", z.boolean());

const details = z.object({
  customerName: z.string().trim().min(1, "Enter the customer's name").max(120),
  customerEmail: z.union([z.literal(""), z.email("Enter a valid email").max(200)]).default("").transform((s) => s || null),
  description: z.string().trim().min(2, "Say what is being shipped").max(300),
  mode: z.enum(["ROAD", "SEA", "AIR"]),
  origin: place,
  portOut: blank(160),
  portIn: blank(160),
  destination: place,
  eta: day,
});

const bothPorts = (d: { portOut: string | null; portIn: string | null }, ctx: z.RefinementCtx) => {
  if (Boolean(d.portOut) !== Boolean(d.portIn)) ctx.addIssue({ code: "custom", path: [d.portOut ? "portIn" : "portOut"], message: "Enter both ports, or neither" });
};

export const createShipmentSchema = details.extend({ orderId: blank(40), notify: checkbox }).superRefine(bothPorts);
export const editShipmentSchema = details.extend({ id }).superRefine(bothPorts);

export const updateSchema = z.object({
  id,
  status: z.enum(STATUSES as [string, ...string[]], "Choose a status"),
  place,
  note: blank(500),
  /** datetime-local value, US Eastern like the rest of the dashboard; empty means now */
  when: z.union([z.literal(""), z.iso.datetime({ local: true, message: "Choose a date and time" })]).default(""),
  eta: day,
  notify: checkbox,
});

export const removeUpdateSchema = z.object({ id, eventId: id });
export const shipmentNoteSchema = z.object({ id, adminNote: blank(4000) });
