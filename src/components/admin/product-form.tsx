import { AreaField, FormShell, Section, SelectField, SwitchField, TextField } from "@/components/admin/form";
import { ImageListField, type Img } from "@/components/admin/image-fields";
import { OptionsEditor, type Group } from "@/components/admin/options-editor";
import { ConfirmDelete } from "@/components/admin/confirm-delete";
import { BODY_TYPES, FUEL_TYPES, type CarAttrs } from "@/lib/car-types";
import type { Product } from "@/generated/prisma/client";
import { deleteProduct, saveProduct } from "@/server/actions/admin/products";

type Category = { id: string; name: string; kind: string };

/** Create / edit form. Price fields are whole dollars; the public page prefers them over the original price block. */
export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const p = product;
  const car = (p?.specs as { shop?: { car?: CarAttrs } } | null | undefined)?.shop?.car;
  const price = (name: string, label: string, v: number | null | undefined, hint?: string) => (
    <TextField name={name} label={label} type="number" min={0} step={1} inputMode="numeric" defaultValue={v} hint={hint} />
  );
  return (
    <FormShell action={saveProduct} submit={p ? "Update" : "Publish"} side={<>
      <SwitchField name="published" label="Published" hint="Off hides the product from the whole site and keeps its data." defaultChecked={p?.published ?? true} />
      <SwitchField name="oneOff" label="Single unit" hint="A used or one-of-a-kind vehicle: it can be reserved and sold once." defaultChecked={p?.oneOff ?? false} />
      <SelectField name="availability" label="Availability" defaultValue={p?.availability ?? "AVAILABLE"} options={[{ value: "AVAILABLE", label: "Available" }, { value: "RESERVED", label: "Reserved" }, { value: "SOLD", label: "Sold" }]} />
    </>}>
      <input type="hidden" name="id" value={p?.id ?? ""} />

      <Section title="Basics">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="name" label="Name" defaultValue={p?.name} required />
          <TextField name="slug" label="URL slug" defaultValue={p?.slug} readOnly={Boolean(p)} required={!p} hint={p ? `Public URL: /product/${p.slug}/ (cannot change after creation)` : "Becomes /product/<slug>/. Cannot change later."} />
          <SelectField name="categoryId" label="Category" defaultValue={p?.categoryId ?? categories[0]?.id} options={categories.map((c) => ({ value: c.id, label: c.name }))} />
          <TextField name="brand" label="Brand" defaultValue={p?.brand ?? "Whisper"} required />
          <TextField name="seats" label="Seats" type="number" min={0} max={12} defaultValue={p?.seats} />
          <SelectField name="fuel" label="Fuel" defaultValue={p?.fuel ?? ""} options={[{ value: "", label: "—" }, { value: "electric", label: "Electric" }, { value: "gas", label: "Gas" }]} />
          <SelectField name="condition" label="Condition" defaultValue={p?.condition ?? "New"} options={[{ value: "New", label: "New" }, { value: "Pre-Owned", label: "Pre-Owned" }]} />
        </div>
      </Section>

      <Section title="Car details (Cars category)">
        <div className="grid gap-4 md:grid-cols-3">
          <TextField name="carModel" label="Model" defaultValue={car?.model} hint="For example: Civic" />
          <SelectField name="carBody" label="Body style" defaultValue={car?.body ?? ""} options={[{ value: "", label: "—" }, ...BODY_TYPES.map((b) => ({ value: b, label: b }))]} />
          <SelectField name="carFuel" label="Fuel type" defaultValue={car?.fuel ?? ""} options={[{ value: "", label: "—" }, ...FUEL_TYPES.map((f) => ({ value: f, label: f }))]} />
          <TextField name="carMileage" label="Mileage" type="number" min={0} step={1} inputMode="numeric" defaultValue={car?.mileage} />
          <TextField name="carTransmission" label="Transmission" defaultValue={car?.transmission} hint="Automatic or Manual" />
          <TextField name="carDrivetrain" label="Drivetrain" defaultValue={car?.drivetrain} hint="FWD, RWD or AWD" />
          <TextField name="carColor" label="Exterior color" defaultValue={car?.color} />
        </div>
        <p className="text-xs text-muted-foreground">Brand is the make, and the year is read from the name (for example “2016 Honda Civic Sedan”). For a price drop, set MSRP to the old price.</p>
      </Section>

      <Section title="Prices (whole dollars)">
        <div className="grid gap-4 md:grid-cols-3">
          {price("msrp", "MSRP", p?.msrp)}
          {price("factoryPrice", "Price shown (factory direct)", p?.factoryPrice, "The big price on the product page.")}
          {price("cashPrice", "Pay in full", p?.cashPrice)}
          {price("monthly", "Per month", p?.monthly)}
          {price("couponValue", "Local store coupon", p?.couponValue)}
          {price("couponPrice", "Price after coupon", p?.couponPrice)}
        </div>
        <p className="text-xs text-muted-foreground">The “SAVE $…” labels keep the wording of the original price block. A blank field keeps the original value.</p>
      </Section>

      <Section title="Home grid card and banner">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="cardLine1" label="Card line 1" defaultValue={p?.cardLine1} />
          <TextField name="cardLine2" label="Card line 2" defaultValue={p?.cardLine2} />
        </div>
        <TextField name="tagline" label="Banner tagline" defaultValue={p?.tagline} />
      </Section>

      <Section title="Description">
        <AreaField name="description" label="Description (HTML: p, ul, li, strong, a, h2–h4)" defaultValue={p?.description} rows={8} className="font-mono text-xs" />
      </Section>

      <Section title="Images">
        <ImageListField name="images" label="Gallery (first image is the main one)" initial={((p?.images as Img[] | null) ?? []).map((i) => ({ url: i.url, alt: i.alt ?? "" }))} />
      </Section>

      <Section title="Options (configurator)">
        <OptionsEditor name="options" initial={(p?.options as Group[] | null) ?? []} />
      </Section>
    </FormShell>
  );
}

export function DeleteProduct({ id, name }: { id: string; name: string }) {
  return <ConfirmDelete id={id} name={name} action={deleteProduct} />;
}
