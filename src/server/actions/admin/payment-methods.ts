"use server";

import bcrypt from "bcryptjs";
import { revalidatePath, updateTag } from "next/cache";
import { SITE_EMAIL, SITE_NAME } from "@/lib/brand";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/form-state";
import { blockedSchema, newMethodSchema, paymentMethodSchema } from "@/lib/order-validators";
import { fieldValues, KINDS, missingDetails } from "@/lib/payment-kinds";
import { failed, invalid, isUnique, pick, saved } from "@/server/admin-form";
import { requireAdmin } from "@/server/admin";
import { confirm } from "@/server/mail";
import { limited } from "@/server/rate-limit";

const MAX_QR_BYTES = 500 * 1024;

function expire() {
  updateTag("payment-methods");
  revalidatePath("/admin/payments/", "layout");
}

function qrType(b: Uint8Array): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  return null;
}

/** Goes to MAIL_TO, not the address set in the dashboard: whoever takes over a login could change that one first. */
async function alertOwner(subject: string, text: string) {
  const to = (process.env.MAIL_TO || SITE_EMAIL).split(",").map((s) => s.trim()).filter(Boolean);
  await Promise.all(to.map((address) => confirm(address, `${SITE_NAME}: ${subject}`, text)));
}

export async function savePaymentMethod(_prev: FormState, formData: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const email = admin.email!;
  const raw = pick(paymentMethodSchema, formData);
  const typed: Record<string, string> = {};
  for (const [k, v] of formData) if (typeof v === "string" && k !== "password") typed[k] = v.slice(0, 3000);
  const parsed = paymentMethodSchema.safeParse(raw);
  if (!parsed.success) return invalid(parsed.error, typed);
  const d = parsed.data;

  // Changing where money goes needs the password again, even with a live session.
  if (await limited("payment-password", 10)) return failed("Too many attempts. Please wait a few minutes.", typed);
  const user = await db.adminUser.findUnique({ where: { email: email.toLowerCase() } });
  if (!user || !(await bcrypt.compare(d.password, user.passwordHash))) return { status: "error", message: "Wrong password. Nothing was saved.", fields: { password: "Wrong password" }, values: typed };

  const current = await db.paymentMethod.findUnique({ where: { id: d.id } });
  if (!current) return failed("That payment method no longer exists.");
  const values: Record<string, string> = {};
  for (const { key } of KINDS[current.kind].fields) {
    const v = String(formData.get(`f_${key}`) ?? "").trim().slice(0, 300);
    if (v) values[key] = v;
  }

  let qr: { qr: Uint8Array<ArrayBuffer> | null; qrType: string | null } | undefined;
  const file = formData.get("qr");
  if (KINDS[current.kind].qr && file instanceof File && file.size > 0) {
    if (file.size > MAX_QR_BYTES) return failed("The QR code is larger than 500 KB.", typed);
    const data = new Uint8Array(await file.arrayBuffer());
    const type = qrType(data);
    if (!type) return failed("The QR code must be a PNG or JPG image.", typed);
    qr = { qr: data, qrType: type };
  } else if (d.removeQr) qr = { qr: null, qrType: null };

  const missing = missingDetails(current.kind, values, d.details);
  if (d.enabled && missing.length) return failed(`Fill in before switching on: ${missing.join(", ")}.`, typed);

  const before = fieldValues(current.kind, current.fields);
  const changed = KINDS[current.kind].fields.filter((f) => (before[f.key] ?? "") !== (values[f.key] ?? "")).map((f) => f.label);
  if (current.details !== d.details) changed.push("Instructions");
  if (current.countries.join() !== d.countries.join()) changed.push("Countries");
  if (qr) changed.push("QR code");
  const notes = [current.enabled !== d.enabled ? `switched ${d.enabled ? "on" : "off"}` : "", changed.length ? `changed ${changed.join(", ")}` : ""].filter(Boolean);
  if (!notes.length) return saved("Nothing changed.");
  const summary = notes.join("; ");

  await db.$transaction([
    db.paymentMethod.update({ where: { id: d.id }, data: { enabled: d.enabled, details: d.details, countries: d.countries, fields: values, ...qr } }),
    db.paymentMethodLog.create({ data: { methodId: d.id, adminEmail: email, summary } }),
  ]);
  await alertOwner(`payment method changed: ${current.name}`, `${email} ${summary} on ${current.name}.\n\nIf this was not you, change the admin password and check the payment details now.`);
  expire();
  return saved(d.enabled ? "Saved. Customers can choose it." : "Saved. It is switched off.");
}

export async function addPaymentMethod(_prev: FormState, formData: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const raw = pick(newMethodSchema, formData);
  const parsed = newMethodSchema.safeParse(raw);
  if (!parsed.success) return invalid(parsed.error, raw);
  const id = parsed.data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!id || id === "other") return failed("Choose another name.", raw);
  try {
    await db.paymentMethod.create({ data: { id, name: parsed.data.name, kind: parsed.data.kind, group: "Custom", sort: 1000 } });
    await db.paymentMethodLog.create({ data: { methodId: id, adminEmail: admin.email!, summary: "added" } });
  } catch (e) {
    return failed(isUnique(e) ? "That method already exists." : "Could not add the method.", raw);
  }
  expire();
  return saved("Added. Open it in the list to fill in its details.");
}

export async function saveBlockedCountries(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const raw = pick(blockedSchema, formData);
  const parsed = blockedSchema.safeParse(raw);
  if (!parsed.success) return invalid(parsed.error, raw);
  const value = parsed.data.blocked;
  await db.setting.upsert({ where: { key: "blockedCountries" }, update: { value }, create: { key: "blockedCountries", value } });
  expire();
  return saved("Saved.");
}
