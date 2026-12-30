import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaField, FormShell, Section, SelectField, SwitchField, TextField } from "@/components/admin/form";
import { PageHeader } from "@/components/admin/page-header";
import { RemoveUpdate } from "@/components/admin/remove-update";
import { ShipmentFields } from "@/components/admin/shipment-fields";
import { CopyButton } from "@/components/cart/copy-button";
import { Badge } from "@/components/ui/badge";
import { SITE_URL } from "@/lib/brand";
import { db } from "@/lib/db";
import { STATUS_NAME, STATUSES, type StopRole } from "@/lib/tracking";
import { addUpdate, editShipment, removeUpdate, saveShipmentNote } from "@/server/actions/admin/shipments";
import { requireAdmin } from "@/server/admin";
import { routeOf, trackPath } from "@/server/shipments";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/New_York", timeZoneName: "short" });

export default async function ShipmentPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const s = await db.shipment.findUnique({ where: { id }, include: { order: { select: { id: true, number: true } }, events: { orderBy: [{ occurredAt: "desc" }, { createdAt: "desc" }] } } });
  if (!s) notFound();
  const { stops } = routeOf(s);
  const place = (role: StopRole) => stops.find((x) => x.role === role)?.place;
  const link = `${SITE_URL}${trackPath(s.number)}`;
  const latest = s.events.find((e) => !e.voidedAt);

  return (
    <>
      <PageHeader title={`Shipment ${s.number}`} description={s.description}>
        <Badge variant="info">{STATUS_NAME[s.status]}</Badge>
        {s.order && <Link href={`/admin/orders/${s.order.id}/`} className="text-sm text-primary underline-offset-4 hover:underline">Order {s.order.number}</Link>}
        <Link href={trackPath(s.number)} target="_blank" className="text-sm text-primary underline-offset-4 hover:underline">Customer view</Link>
        <Link href="/admin/shipments/" className="text-sm text-primary underline-offset-4 hover:underline">All shipments</Link>
      </PageHeader>

      {/* "Add update" comes first on a phone: it is what staff open this page for. */}
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="space-y-4 xl:order-2">
          <Section title="Add update">
            <FormShell action={addUpdate} submit="Post update">
              <input type="hidden" name="id" value={s.id} />
              {/* The key resets the fields after each posted update; the form keeps its result message. */}
              <div key={s.events.length} className="space-y-4">
              <SelectField name="status" label="Status" defaultValue={s.status} options={STATUSES.map((v) => ({ value: v, label: STATUS_NAME[v] }))} />
              <TextField name="place" label="Where is it now?" defaultValue={latest?.place} required list="stops" hint="A route stop, “City, Country”, or Name @ lat, lng" />
              <datalist id="stops">{stops.map((x) => <option key={x.role} value={x.place} />)}</datalist>
              <AreaField name="note" label="Note for the customer (optional)" rows={2} />
              <TextField name="when" label="When (US Eastern, blank = now)" type="datetime-local" />
              <TextField name="eta" label="Change expected arrival (optional)" type="date" />
              <SwitchField name="notify" label="Email the customer" defaultChecked={Boolean(s.customerEmail)} />
              </div>
            </FormShell>
          </Section>
          <Section title="Customer link">
            <p className="text-xs break-all">{link}</p>
            <CopyButton value={link} label="tracking link" />
          </Section>
          <Section title="Internal note">
            <FormShell action={saveShipmentNote}>
              <input type="hidden" name="id" value={s.id} />
              <AreaField name="adminNote" label="Only staff see this" defaultValue={s.adminNote} rows={3} />
            </FormShell>
          </Section>
        </div>

        <div className="min-w-0 space-y-4 xl:order-1">
          <Section title="History">
            <ol className="divide-y">
              {s.events.map((e) => (
                <li key={e.id} className="flex flex-wrap items-start justify-between gap-2 py-3 first:pt-0 last:pb-0">
                  <div className={e.voidedAt ? "text-muted-foreground line-through" : undefined}>
                    <p className="text-sm font-semibold">{STATUS_NAME[e.status]} · {e.place}</p>
                    {e.note && <p className="text-sm whitespace-pre-wrap">{e.note}</p>}
                    <p className="text-xs text-muted-foreground">{fmt.format(e.occurredAt)} · {e.adminEmail}{e.lat == null && " · not on map"}</p>
                  </div>
                  {e.voidedAt ? (
                    <p className="text-xs text-muted-foreground">removed by {e.voidedBy}</p>
                  ) : (
                    <RemoveUpdate id={s.id} eventId={e.id} label={`${STATUS_NAME[e.status]} · ${e.place}`} action={removeUpdate} />
                  )}
                </li>
              ))}
            </ol>
          </Section>

          <FormShell action={editShipment} submit="Save shipment">
            <input type="hidden" name="id" value={s.id} />
            <ShipmentFields d={{ customerName: s.customerName, customerEmail: s.customerEmail, description: s.description, mode: s.mode, origin: place("origin"), portOut: place("portOut"), portIn: place("portIn"), destination: place("destination"), eta: s.eta?.toISOString().slice(0, 10) }} />
          </FormShell>
        </div>
      </div>
    </>
  );
}
