import "server-only";
import { SITE_EMAIL } from "@/lib/brand";
import nodemailer from "nodemailer";

/** One plain-text email. Returns false instead of throwing; provider errors are never surfaced. Branded templates wait for the client's samples (docs/08 question 2). */
async function send(to: string[], subject: string, text: string, replyTo?: string): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || to.length === 0) return false;
  const port = Number(SMTP_PORT) || 465;
  try {
    const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS }, connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000 });
    await transport.sendMail({ from: MAIL_FROM || SMTP_USER, to, subject, text, replyTo });
    return true;
  } catch {
    return false;
  }
}

/** Notification to MAIL_TO; the sender's address becomes Reply-To so staff can answer directly. */
export async function notify(subject: string, text: string, replyTo?: string): Promise<boolean> {
  let configured = "";
  try {
    const { db } = await import("@/lib/db");
    const row = await db.setting.findUnique({ where: { key: "site" } });
    const v = (row?.value as { notifyEmail?: unknown } | null)?.notifyEmail;
    if (typeof v === "string") configured = v;
  } catch {
    // DB unavailable: MAIL_TO below
  }
  const to = (configured || process.env.MAIL_TO || SITE_EMAIL).split(",").map((s) => s.trim()).filter(Boolean);
  return send(to, subject, text, replyTo);
}

/** Confirmation to the person who submitted. Best effort. */
export const confirm = (to: string, subject: string, text: string) => send([to], subject, text);
