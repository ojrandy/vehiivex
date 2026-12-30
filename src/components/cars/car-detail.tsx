import Link from "next/link";
import { Car as CarIcon, Cog, Fuel, Gauge, Palette, Settings2 } from "lucide-react";
import { AddToCart } from "@/components/cart/add-to-cart";
import { SiteForm } from "@/components/forms/site-form";
import { ProductGallery } from "@/components/product/product-gallery";
import { getCars, toCar } from "@/lib/cars";
import { money } from "@/lib/catalog-types";
import { clean } from "@/lib/sanitize";
import type { ShopItem } from "@/lib/shop";
import { CarCard } from "./car-card";
import { CarRail } from "./car-rail";
import { MakeLogo } from "./make-logo";

const h2 = "headline text-2xl text-dark";

export async function CarDetail({ item }: { item: ShopItem }) {
  const car = toCar(item);
  const others = (await getCars()).filter((c) => c.slug !== car.slug && c.availability !== "SOLD");
  const similar = others
    .sort((a, b) => Number(b.body === car.body) - Number(a.body === car.body) || Math.abs((a.price ?? 0) - (car.price ?? 0)) - Math.abs((b.price ?? 0) - (car.price ?? 0)))
    .slice(0, 8);
  const specs = [
    { icon: Gauge, label: "Mileage", value: car.mileage != null ? `${car.mileage.toLocaleString("en-US")} mi.` : "On request" },
    { icon: CarIcon, label: "Body style", value: car.body },
    { icon: Fuel, label: "Fuel type", value: car.fuel },
    { icon: Settings2, label: "Transmission", value: car.transmission },
    { icon: Cog, label: "Drivetrain", value: car.drivetrain },
    { icon: Palette, label: "Exterior", value: car.color },
  ].filter((s) => s.value);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Car",
    name: car.name,
    brand: { "@type": "Brand", name: car.make },
    model: car.model,
    vehicleModelDate: car.year ?? undefined,
    bodyType: car.body,
    mileageFromOdometer: car.mileage != null ? { "@type": "QuantitativeValue", value: car.mileage, unitCode: "SMI" } : undefined,
    image: car.images.map((i) => i.url),
    description: car.summary,
    url: `/product/${car.slug}/`,
    itemCondition: "https://schema.org/UsedCondition",
    ...(car.price != null && { offers: { "@type": "Offer", priceCurrency: car.currency ?? "USD", price: car.price, ...(car.sourceUrl && { url: car.sourceUrl }), availability: car.availability === "AVAILABLE" ? "https://schema.org/InStock" : "https://schema.org/SoldOut" } }),
  };

  return (
    <div className="mx-auto max-w-[1218px] px-4 pb-16 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-3 py-5 text-[13px] text-muted-ink">
        <Link href="/" className="hover:text-brand-red">Home</Link>
        <span aria-hidden="true">›</span>
        <Link href="/cars-for-sale/" className="hover:text-brand-red">Used Cars</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page" className="font-bold text-dark">Used {car.name}</span>
      </nav>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          <div className="car-photo">
            {car.images.length > 0 ? <ProductGallery images={car.images} name={car.name} /> : <div className="aspect-[4/3]" />}
          </div>

          <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {specs.map((s) => (
              <li key={s.label} className="flex items-center gap-3 text-sm text-dark">
                <s.icon aria-hidden="true" className="size-4 shrink-0" />
                <span>{s.label}</span>
                <span aria-hidden="true" className="flex-1 border-b border-dotted border-line" />
                <span className="slant bg-dark px-5 py-1 font-bold text-paper">{s.value}</span>
              </li>
            ))}
          </ul>

          <nav aria-label="Car details" className="mt-10 flex gap-8 overflow-x-auto border-b border-line text-base">
            {[["#overview", "Overview"], ...(item.body ? [["#description", "Description"]] : []), ["#enquire", "Check Availability"]].map(([to, label]) => (
              <a key={to} href={to} className="border-b-4 border-transparent pb-3 whitespace-nowrap text-dark hover:border-brand-red">{label}</a>
            ))}
          </nav>

          <section id="overview" aria-labelledby="overview-h" className="mt-8 scroll-mt-24">
            <h2 id="overview-h" className={h2}>Overview</h2>
            <p className="mt-3 leading-7">{car.summary}</p>
          </section>

          {car.price != null && (
            <p className="mt-6 border border-line bg-panel p-5 text-sm leading-6">
              {car.source ? `Price and availability are set by ${car.source} and its seller, and may have changed. Check them there before you decide.` : "Price shown is for the vehicle. Ask us about taxes, registration and delivery before you reserve."}
            </p>
          )}

          {item.body && (
            <section id="description" aria-labelledby="description-h" className="mt-10 scroll-mt-24">
              <h2 id="description-h" className={`${h2} mb-3`}>Description</h2>
              <div className="rich [&_h2]:!hidden" dangerouslySetInnerHTML={{ __html: clean(item.body) }} />
            </section>
          )}
        </div>

        <div className="space-y-5 border border-line p-6">
          <div>
            <MakeLogo make={car.make} className="mb-3 h-12 w-16" />
            <h1 className="headline text-[22px] leading-7 text-dark">{car.name}</h1>
            <p className="headline mt-3 text-[30px] leading-none text-dark">
              {car.price == null ? "Call for price" : money(car.price, car.currency)}
              {car.was != null && <s className="ml-3 text-base font-medium text-muted-ink">{money(car.was, car.currency)}</s>}
            </p>
          </div>
          {car.source && car.sourceUrl ? (
            <section id="enquire" aria-labelledby="enquire-h" className="scroll-mt-24 border-t border-line pt-5">
              <h2 id="enquire-h" className="text-lg font-bold text-dark">Sold through {car.source}</h2>
              <a href={car.sourceUrl} target="_blank" rel="sponsored nofollow noopener" className="mt-3 flex min-h-12 items-center justify-center rounded-sm bg-brand-red px-4 text-sm font-bold text-paper uppercase hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red">
                View this car on {car.source}
              </a>
              <p className="mt-3 text-sm leading-6 text-muted-ink">Affiliate listing: we may earn a commission if you use this link.</p>
            </section>
          ) : (
            <>
              {car.price != null && <AddToCart slug={car.slug} name={car.name} image={car.image} price={car.price} oneOff={car.oneOff} availability={car.availability} className="w-full" />}
              <section id="enquire" aria-labelledby="enquire-h" className="scroll-mt-24 border-t border-line pt-5">
                <h2 id="enquire-h" className="text-lg font-bold text-dark">Request Information</h2>
                <div className="[&>div]:mt-3">
                  <SiteForm kind="quote" defaults={{ interest: car.name, message: `I'd like to know if the ${car.name} is still available.` }} />
                </div>
              </section>
            </>
          )}
        </div>
      </div>

      {similar.length > 0 && (
        <section aria-labelledby="similar-h" className="mt-16">
          <h2 id="similar-h" className={`${h2} mb-5`}>Similar Cars</h2>
          <CarRail label="Similar cars">
            {similar.map((c) => (
              <li key={c.slug}>
                <CarCard car={c} />
              </li>
            ))}
          </CarRail>
        </section>
      )}
    </div>
  );
}
