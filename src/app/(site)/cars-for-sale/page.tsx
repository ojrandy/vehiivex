import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SlidersHorizontal } from "lucide-react";
import { CarCard } from "@/components/cars/car-card";
import { SiteForm } from "@/components/forms/site-form";
import { BODY_TYPES, bodyPlural, FUEL_TYPES } from "@/lib/car-types";
import { getCars, makesAndModels, type Car } from "@/lib/cars";
import { money } from "@/lib/catalog-types";

export const metadata: Metadata = {
  title: "Used Cars for Sale",
  description: "Filter used cars by make, model, body style, price, year and mileage.",
  alternates: { canonical: "/cars-for-sale/" },
};

const PAGE_SIZE = 12;
const PRICES = [5000, 10000, 15000, 20000, 30000, 50000, 100000];
const MILES = [30000, 60000, 100000, 150000];

const BODY_INTRO: Record<string, { title: string; text: string; href: string; guide: string }> = {
  truck: { title: "Used pickup trucks", text: "Match the truck to the load: check the cab and bed size, the drivetrain, and the tow and payload ratings for that exact vehicle.", href: "/used-pickup-truck-buying-guide/", guide: "Read the pickup buying guide" },
  van: { title: "Used vans", text: "Decide between people and cargo first, then check the length, roof height, sliding doors and service history.", href: "/used-van-buying-guide/", guide: "Read the van buying guide" },
};

type Query = Partial<Record<string, string | string[]>>;
const one = (v: string | string[] | undefined) => (typeof v === "string" ? v.trim().slice(0, 60) : "");

const SORT: Record<string, { label: string; by: (a: Car, b: Car) => number }> = {
  // the incoming order is already "featured, then newest"
  "": { label: "Best Match", by: () => 0 },
  "price-asc": { label: "Price: Low to High", by: (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity) },
  "price-desc": { label: "Price: High to Low", by: (a, b) => (b.price ?? -1) - (a.price ?? -1) },
  year: { label: "Year: Newest", by: (a, b) => (b.year ?? 0) - (a.year ?? 0) },
  mileage: { label: "Mileage: Lowest", by: (a, b) => (a.mileage ?? Infinity) - (b.mileage ?? Infinity) },
};

const control = "h-12 w-full border border-line bg-paper px-3 text-sm text-dark focus-visible:outline-2 focus-visible:outline-brand-red";

function Select({ name, label, value, any, options }: { name: string; label: string; value: string; any: string; options: [string, string][] }) {
  return (
    <label className="block flex-1">
      <span className="sr-only">{label}</span>
      <select name={name} defaultValue={value} className={control}>
        <option value="">{any}</option>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="mt-5">
      <legend className="mb-2 text-base font-bold text-dark">{title}</legend>
      {children}
    </fieldset>
  );
}

async function Results({ searchParams }: { searchParams: Promise<Query> }) {
  const [sp, cars] = await Promise.all([searchParams, getCars()]);
  const f = {
    make: one(sp.make), model: one(sp.model), body: one(sp.body), fuel: one(sp.fuel),
    min: one(sp.min), max: one(sp.max), from: one(sp.from), to: one(sp.to), miles: one(sp.miles),
  };
  const sort = Object.hasOwn(SORT, one(sp.sort)) ? one(sp.sort) : "";
  const n = (v: string) => Number(v) || 0;
  const same = (a: string | undefined, b: string) => !b || a?.toLowerCase() === b.toLowerCase();
  const found = cars
    .filter((c) =>
      same(c.make, f.make) && same(c.body, f.body) && same(c.fuel, f.fuel) &&
      // a model search also finds its variants: "RAV4" matches "RAV4 Hybrid"
      (!f.model || c.model.toLowerCase().startsWith(f.model.toLowerCase())) &&
      (!n(f.min) || (c.price ?? 0) >= n(f.min)) && (!n(f.max) || (c.price ?? Infinity) <= n(f.max)) &&
      (!n(f.from) || (c.year ?? 0) >= n(f.from)) && (!n(f.to) || (c.year ?? Infinity) <= n(f.to)) &&
      (!n(f.miles) || (c.mileage != null && c.mileage <= n(f.miles))),
    )
    .sort(SORT[sort].by);
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.floor(n(one(sp.page))) || 1));
  const href = (p: number) => {
    const qs = new URLSearchParams(Object.entries({ ...f, sort, page: p > 1 ? String(p) : "" }).filter(([, v]) => v)).toString();
    return `/cars-for-sale/${qs ? `?${qs}` : ""}`;
  };
  const makes = makesAndModels(cars);
  const years = [...new Set(cars.flatMap((c) => c.year ?? []))].sort((a, b) => b - a).map((y): [string, string] => [String(y), String(y)]);
  const prices = PRICES.map((p): [string, string] => [String(p), money(p)]);
  const intro = BODY_INTRO[f.body.toLowerCase()];
  const pager = "inline-flex min-h-11 items-center rounded-sm border border-brand-red px-6 text-sm font-bold text-brand-red uppercase hover:bg-brand-red hover:text-paper";

  return (
    // key: the uncontrolled fields must reset when the query changes by link
    <form key={href(page)} action="/cars-for-sale/" className="mt-5 grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
      <div className="bg-panel p-4">
        <input type="checkbox" id="show-filters" className="peer sr-only lg:hidden" />
        <label htmlFor="show-filters" className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm bg-dark text-sm font-bold text-paper uppercase peer-focus-visible:outline-2 peer-focus-visible:outline-brand-red lg:hidden">
          <SlidersHorizontal aria-hidden="true" className="size-4" /> Filters
        </label>
        <div className="hidden peer-checked:block lg:block">
          <Group title="Make & Model">
            <Select name="make" label="Make" value={f.make} any="Make" options={makes.map((m) => [m.make, m.make])} />
            <label className="block">
              <span className="sr-only">Model</span>
              <select name="model" defaultValue={f.model} className={control}>
                <option value="">Model</option>
                {makes.filter((m) => !f.make || same(m.make, f.make)).map((m) => (
                  <optgroup key={m.make} label={m.make}>
                    {m.models.map((x) => <option key={x}>{x}</option>)}
                  </optgroup>
                ))}
              </select>
            </label>
          </Group>
          <Group title="Body Style">
            <Select name="body" label="Body style" value={f.body} any="Any" options={BODY_TYPES.map((b) => [b, bodyPlural(b)])} />
          </Group>
          <Group title="Vehicle Price">
            <div className="flex items-center gap-2">
              <Select name="min" label="Minimum price" value={f.min} any="No min" options={prices} />
              <span className="text-sm">to</span>
              <Select name="max" label="Maximum price" value={f.max} any="No max" options={prices} />
            </div>
          </Group>
          <Group title="Year">
            <div className="flex items-center gap-2">
              <Select name="from" label="From year" value={f.from} any="All years" options={years} />
              <span className="text-sm">to</span>
              <Select name="to" label="To year" value={f.to} any="All years" options={years} />
            </div>
          </Group>
          <Group title="Mileage">
            <Select name="miles" label="Maximum mileage" value={f.miles} any="Any" options={MILES.map((m) => [String(m), `Under ${m.toLocaleString("en-US")}`])} />
          </Group>
          <Group title="Fuel Type">
            <Select name="fuel" label="Fuel type" value={f.fuel} any="Any" options={FUEL_TYPES.map((x) => [x, x])} />
          </Group>
          <button type="submit" className="mt-6 min-h-12 w-full bg-brand-red text-sm font-bold text-paper uppercase hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red">
            Show results
          </button>
          <Link href="/cars-for-sale/" className="mt-3 block text-center text-sm font-bold text-brand-red hover:underline">Clear all</Link>
        </div>
      </div>

      <div>
        {intro && (
          <div className="mb-4 border-l-4 border-brand-red bg-panel p-4">
            <h2 className="headline text-xl text-dark">{intro.title}</h2>
            <p className="mt-1 text-sm text-dark">{intro.text}</p>
            <Link href={intro.href} className="mt-2 inline-block text-sm font-bold text-brand-red underline">{intro.guide}</Link>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-ink" aria-live="polite">{found.length} {found.length === 1 ? "car" : "cars"}</p>
          <div className="flex items-center gap-2 text-sm">
            <label htmlFor="sort" className="text-muted-ink">Sort By:</label>
            <select id="sort" name="sort" defaultValue={sort} className="h-11 bg-transparent font-bold text-dark">
              {Object.entries(SORT).map(([v, s]) => <option key={v} value={v}>{s.label}</option>)}
            </select>
            <button type="submit" className="min-h-11 rounded-sm border border-dark px-3 font-bold hover:bg-dark hover:text-paper">Apply</button>
          </div>
        </div>

        {found.length === 0 ? (
          <p className="mt-4 border border-line p-8 text-center">
            No cars match those filters yet. <Link href="/cars-for-sale/" className="font-bold text-brand-red underline">See all cars</Link> or tell us what you are looking for below.
          </p>
        ) : (
          <ul className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((c, i) => (
              <li key={c.slug}>
                <CarCard car={c} priority={i < 3} />
              </li>
            ))}
          </ul>
        )}

        {pages > 1 && (
          <nav aria-label="Pages" className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {page > 1 && <Link href={href(page - 1)} className={pager}>Previous</Link>}
            <span className="text-sm">Page {page} of {pages}</span>
            {page < pages && <Link href={href(page + 1)} className={pager}>Next</Link>}
          </nav>
        )}
      </div>
    </form>
  );
}

export default function CarsForSale({ searchParams }: PageProps<"/cars-for-sale">) {
  return (
    <div className="mx-auto max-w-[1280px] px-4 pt-6 pb-16">
      <h1 className="headline text-2xl text-dark">Used Cars for Sale</h1>
      <h2 className="sr-only">Search results</h2>
      <Suspense fallback={<p className="py-20 text-center text-muted-ink">Loading cars…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
      <section aria-labelledby="request-h" className="mt-16 max-w-[860px]">
        <h2 id="request-h" className="headline text-2xl text-dark">Can&apos;t find your car?</h2>
        <p className="mt-2">Tell us the make, model, year and budget you have in mind and we will get back to you with options.</p>
        <SiteForm kind="quote" />
      </section>
    </div>
  );
}
