import type { Metadata } from "next";
import { LocationsFinder, type FinderStore } from "@/components/locations/locations-finder";
import Link from "next/link";
import { getCities, getStates, locationsIndexSeo } from "@/lib/content";
import { seoDescription, seoTitle } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const s = locationsIndexSeo();
  return { title: seoTitle(s.title), description: seoDescription(s.description) ?? "Find our golf cart locations with addresses, phone numbers and hours.", alternates: { canonical: "/locations/" } };
}

const titleCase = (slug: string) => slug.split("-").filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

export default async function LocationsPage() {
  const stores: FinderStore[] = (await getCities())
    .filter((c) => c.lat != null && c.lng != null)
    .sort((a, b) => a.city.localeCompare(b.city))
    .map((c) => ({
      slug: c.slug,
      city: c.city,
      state: c.state,
      stateName: titleCase(c.stateSlug || c.slug),
      address: c.address,
      addressLines: c.addressLines,
      zip: c.zip,
      phone: c.phone,
      phoneHref: c.phoneHref,
      lat: c.lat as number,
      lng: c.lng as number,
    }));
  const states = await getStates();
  return (
    <>
      <LocationsFinder stores={stores} />
      <nav aria-label="Locations by state" className="mx-auto max-w-[1218px] px-6 py-10">
        <h2 className="mb-3 text-2xl font-bold">Browse by state</h2>
        <ul className="flex flex-wrap gap-x-5">
          {states.map((s) => (
            <li key={s.slug}>
              <Link href={`/locations/${s.slug}/`} className="inline-flex min-h-11 items-center hover:text-brand-red hover:underline">{s.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
