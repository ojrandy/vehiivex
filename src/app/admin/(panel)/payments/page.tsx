import Link from "next/link";
import { FormShell, SelectField, TextField } from "@/components/admin/form";
import { PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { db } from "@/lib/db";
import { fieldValues, KINDS, missingDetails, PAYMENT_KINDS } from "@/lib/payment-kinds";
import { addPaymentMethod, saveBlockedCountries } from "@/server/actions/admin/payment-methods";
import { requireAdmin } from "@/server/admin";

export default async function PaymentsPage({ searchParams }: PageProps<"/admin/payments">) {
  await requireAdmin();
  const params = await searchParams;
  const q = String(params.q ?? "").trim().slice(0, 60).toLowerCase();
  const show = params.show === "on" || params.show === "off" ? params.show : "";
  const [methods, blocked] = await Promise.all([
    db.paymentMethod.findMany({ orderBy: [{ sort: "asc" }, { name: "asc" }], omit: { qr: true } }),
    db.setting.findUnique({ where: { key: "blockedCountries" } }),
  ]);
  const listed = methods.filter((m) => (!q || `${m.name} ${m.group} ${m.countries.join(" ")}`.toLowerCase().includes(q)) && (!show || m.enabled === (show === "on")));
  const groups = [...new Set(listed.map((m) => m.group))];
  const blockedList = Array.isArray(blocked?.value) ? (blocked.value as string[]).join(", ") : "";

  return (
    <>
      <PageHeader title="Payments" description={`${methods.filter((m) => m.enabled).length} of ${methods.length} methods are on. Customers only see those.`} />

      <form className="mb-4 flex flex-wrap items-center gap-2" role="search">
        <Input name="q" defaultValue={q} placeholder="Search name or country code" aria-label="Search payment methods" className="h-9 w-64" />
        <div className="w-32">
          <NativeSelect name="show" defaultValue={show} aria-label="Filter by status">
          <option value="">All</option>
          <option value="on">On</option>
          <option value="off">Off</option>
        </NativeSelect>
        </div>
        <Button type="submit" variant="outline" className="h-9">Filter</Button>
      </form>

      <div className="space-y-4">
        {groups.length === 0 && <p className="text-sm text-muted-foreground">No payment method matches.</p>}
        {groups.map((g) => (
          <Card key={g}>
            <CardHeader className="border-b py-2.5"><CardTitle className="text-[15px]">{g}</CardTitle></CardHeader>
            <CardContent>
              <ul className="divide-y">
                {listed.filter((m) => m.group === g).map((m) => (
                  <li key={m.id}>
                    <Link href={`/admin/payments/${m.id}/`} className="flex flex-wrap items-center gap-3 py-3 text-sm font-medium underline-offset-4 hover:underline">
                      {m.name}
                      <Badge variant={m.enabled ? "success" : "neutral"}>{m.enabled ? "On" : "Off"}</Badge>
                      {missingDetails(m.kind, fieldValues(m.kind, m.fields), m.details).length > 0 && <Badge variant="warning">needs details</Badge>}
                      {m.countries.length > 0 && <span className="text-xs font-normal text-muted-foreground">{m.countries.join(", ")}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}

        <Card>
          <CardHeader className="border-b py-2.5"><CardTitle className="text-[15px]">Add another method</CardTitle></CardHeader>
          <CardContent className="max-w-xl">
            <FormShell action={addPaymentMethod} submit="Add">
              <TextField name="name" label="Name" placeholder="e.g. Orange Money Cameroon" />
              <SelectField name="kind" label="Type" defaultValue="HANDLE" options={PAYMENT_KINDS.map((k) => ({ value: k, label: KINDS[k].label }))} />
            </FormShell>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b py-2.5"><CardTitle className="text-[15px]">Countries we do not sell to</CardTitle></CardHeader>
          <CardContent className="max-w-xl">
            <FormShell action={saveBlockedCountries}>
              <TextField name="blocked" label="Two-letter codes" defaultValue={blockedList} hint="Check the current sanctions rules for your country and shipper before launch. These countries are removed from the checkout." />
            </FormShell>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
