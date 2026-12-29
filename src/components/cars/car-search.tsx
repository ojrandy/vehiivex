import { ChevronDown, ChevronRight } from "lucide-react";
import { BODY_TYPES, bodyPlural } from "@/lib/car-types";
import { money } from "@/lib/catalog-types";

const PRICES = [5000, 10000, 15000, 20000, 30000, 50000];

function Field({ name, label, children }: { name: string; label: string; children: React.ReactNode }) {
  return (
    <div className="relative bg-line p-px slant">
      <div className="relative bg-paper slant">
        <label htmlFor={`search-${name}`} className="sr-only">{label}</label>
        <select id={`search-${name}`} name={name} defaultValue="" className="h-12 w-full appearance-none bg-transparent pr-9 pl-6 text-[15px] text-dark focus-visible:bg-panel focus-visible:outline-none">
          {children}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2" />
      </div>
    </div>
  );
}

/** Hero search. A plain GET form, so it works without JavaScript. */
export function CarSearch({ makes }: { makes: { make: string; models: string[] }[] }) {
  return (
    <form action="/cars-for-sale/" className="mt-5 grid gap-2.5 md:grid-cols-[repeat(4,minmax(0,1fr))_auto] md:gap-0">
      <Field name="make" label="Make">
        <option value="">Make</option>
        {makes.map((m) => <option key={m.make}>{m.make}</option>)}
      </Field>
      <Field name="model" label="Model">
        <option value="">Model</option>
        {makes.map((m) => (
          <optgroup key={m.make} label={m.make}>
            {m.models.map((x) => <option key={x}>{x}</option>)}
          </optgroup>
        ))}
      </Field>
      <Field name="body" label="Body style">
        <option value="">Body style</option>
        {BODY_TYPES.map((b) => <option key={b} value={b}>{bodyPlural(b)}</option>)}
      </Field>
      <Field name="max" label="Maximum price">
        <option value="">Max price</option>
        {PRICES.map((p) => <option key={p} value={p}>Under {money(p)}</option>)}
      </Field>
      <button type="submit" className="slant flex h-12 items-center justify-center gap-2 bg-brand-red px-9 text-base font-bold text-paper uppercase hover:bg-brand-red-dark focus-visible:underline md:ml-5">
        Search <ChevronRight aria-hidden="true" className="size-4" />
      </button>
    </form>
  );
}
