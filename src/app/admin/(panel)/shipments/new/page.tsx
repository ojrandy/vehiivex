import Link from "next/link";
import { FormShell, SwitchField } from "@/components/admin/form";
import { PageHeader } from "@/components/admin/page-header";
import { ShipmentFields, type ShipmentDefaults } from "@/components/admin/shipment-fields";
import { countryName } from "@/lib/countries";
import { db } from "@/lib/db";
import { createShipment } from "@/server/actions/admin/shipments";
import { requireAdmin } from "@/server/admin";

export default async function NewShipmentPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const { order: orderId } = await searchParams;
  const order = typeof orderId === "string" ? await db.order.findUnique({ where: { id: orderId }, include: { items: true } }) : null;
  const d: ShipmentDefaults = order
    ? {
        customerName: order.name,
        customerEmail: order.email,
        description: order.items.map((i) => (i.quantity > 1 ? `${i.quantity} × ${i.name}` : i.name)).join(", ").slice(0, 300),
        // The street address stays on the order: the tracking page shows cities only.
        destination: countryName(order.country),
      }
    : {};

  return (
    <>
      <PageHeader title="New shipment" description={order ? `For order ${order.number}. Delivery address: ${order.address || "customer picks up"}` : "For a sale made by phone or in person."}>
        <Link href="/admin/shipments/" className="text-sm text-primary underline-offset-4 hover:underline">All shipments</Link>
      </PageHeader>
      <div className="max-w-3xl">
        <FormShell action={createShipment} submit="Create shipment">
          <input type="hidden" name="orderId" value={order?.id ?? ""} />
          <ShipmentFields d={d} />
          <SwitchField name="notify" label="Email the tracking number to the customer" defaultChecked />
        </FormShell>
      </div>
    </>
  );
}
