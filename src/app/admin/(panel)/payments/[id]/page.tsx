import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaField, FormShell, Section, SwitchField, TextField } from "@/components/admin/form";
import { PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import { fieldValues, KINDS } from "@/lib/payment-kinds";
import { savePaymentMethod } from "@/server/actions/admin/payment-methods";
import { requireAdmin } from "@/server/admin";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/New_York", timeZoneName: "short" });

export default async function PaymentMethodPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const [method, log] = await Promise.all([
    db.paymentMethod.findUnique({ where: { id } }),
    db.paymentMethodLog.findMany({ where: { methodId: id }, orderBy: { createdAt: "desc" }, take: 10 }),
  ]);
  if (!method) notFound();
  const kind = KINDS[method.kind];
  const values = fieldValues(method.kind, method.fields);

  return (
    <>
      <PageHeader title={method.name} description={`${kind.label}. Customers see these details after they place an order.`}>
        <Badge variant={method.enabled ? "success" : "neutral"}>{method.enabled ? "On" : "Off"}</Badge>
        <Link href="/admin/payments/" className="text-sm text-primary underline-offset-4 hover:underline">All methods</Link>
      </PageHeader>

      <div className="max-w-2xl space-y-4">
        <Section title="Details">
          <FormShell action={savePaymentMethod}>
            <input type="hidden" name="id" value={method.id} />
            <SwitchField name="enabled" label="Show to customers" defaultChecked={method.enabled} />
            {kind.fields.map((f) => (
              <TextField key={f.key} name={`f_${f.key}`} label={f.required ? f.label : `${f.label} (optional)`} defaultValue={values[f.key]} maxLength={300} autoComplete="off" />
            ))}
            <AreaField name="details" label={method.kind === "MANUAL" ? "Instructions" : "Extra instructions (optional)"} defaultValue={method.details} rows={4} hint="Plain text." />
            {kind.qr && (
              <>
                {method.qr && method.qrType && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element -- stored in the database, shown as a data URL */}
                    <img src={`data:${method.qrType};base64,${Buffer.from(method.qr).toString("base64")}`} alt={`${method.name} QR code`} className="size-40 rounded border object-contain" />
                    <SwitchField name="removeQr" label="Remove this QR code" />
                  </>
                )}
                <TextField name="qr" label="QR code (optional)" type="file" accept="image/png,image/jpeg" hint="PNG or JPG, 500 KB at most." />
              </>
            )}
            <TextField name="countries" label="Only in these countries (optional)" defaultValue={method.countries.join(", ")} hint="Two-letter codes, e.g. US, GB, CM. Empty means every country." />
            <TextField name="password" label="Your admin password" type="password" autoComplete="current-password" required hint="Needed for every change to payment details." />
          </FormShell>
        </Section>

        <Section title="Recent changes">
          {log.length === 0 ? (
            <p className="text-sm text-muted-foreground">No changes yet.</p>
          ) : (
            <ul className="divide-y text-sm">
              {log.map((l) => (
                <li key={l.id} className="py-2">
                  {fmt.format(l.createdAt)} · {l.adminEmail} {l.summary}
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>
    </>
  );
}
