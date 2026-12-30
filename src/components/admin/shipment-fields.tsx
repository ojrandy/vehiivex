import { Section, SelectField, TextField } from "@/components/admin/form";

export type ShipmentDefaults = { customerName?: string; customerEmail?: string | null; description?: string; mode?: string; origin?: string; portOut?: string; portIn?: string; destination?: string; eta?: string };

/** The fields shared by "new shipment" and "edit shipment". */
export function ShipmentFields({ d = {} }: { d?: ShipmentDefaults }) {
  return (
    <>
      <Section title="Customer and goods">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="customerName" label="Customer name" defaultValue={d.customerName} required hint="Shown masked on the tracking page." />
          <TextField name="customerEmail" label="Email (optional)" type="email" defaultValue={d.customerEmail} hint="Needed to send updates." />
        </div>
        <TextField name="description" label="What is being shipped" defaultValue={d.description} required placeholder="2019 Toyota Camry SE, silver" />
      </Section>
      <Section title="Route">
        <p className="text-sm text-muted-foreground">Use “City, Country”. Customers see these, so no street addresses. For an exact spot add coordinates: Name @ 6.4474, 3.3616</p>
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="origin" label="From" defaultValue={d.origin} required />
          <TextField name="destination" label="To" defaultValue={d.destination} required />
          <SelectField name="mode" label="Main transport" defaultValue={d.mode ?? "ROAD"} options={[{ value: "ROAD", label: "Road" }, { value: "SEA", label: "Sea" }, { value: "AIR", label: "Air" }]} />
          <TextField name="eta" label="Expected arrival" type="date" defaultValue={d.eta} hint="Without a date the map shows only confirmed places." />
          <TextField name="portOut" label="Loading port (export)" defaultValue={d.portOut} />
          <TextField name="portIn" label="Arrival port (export)" defaultValue={d.portIn} />
        </div>
      </Section>
    </>
  );
}
