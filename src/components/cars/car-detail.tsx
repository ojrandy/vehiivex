import Link from "next/link";
import { SITE_EMAIL, SITE_PHONE, SITE_PHONE_HREF } from "@/lib/brand";
import { Car as CarIcon, Cog, Fuel, Gauge, Mail, Palette, Phone, Settings2 } from "lucide-react";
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
  const all = await getCars();
  // neighbours in the list, so every car page is linked from two others
  const at = all.findIndex((c) => c.slug === car.slug);
  const neighbours = at >= 0 && all.length > 2 ? [all[(at + all.length - 1) % all.length], all[(at + 1) % all.length]] : [];
  const others = all.filter((c) => c.slug !== car.slug && c.availability !== "SOLD");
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
    ...(car.price != null && { offers: { "@type": "Offer", priceCurrency: car.currency ?? "USD", price: car.price, availability: car.availability === "AVAILABLE" ? "https://schema.org/InStock" : "https://schema.org/SoldOut" } }),
  };

  // Partner listings are not our stock: enquiry only, never the cart (the order action refuses them too).
  const quoteOnly = Boolean(car.source);
  const link = "hover:text-brand-red hover:underline";
  const outline = "inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full border border-ink px-6 font-bold whitespace-nowrap hover:bg-outlet-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

  return (
    <div className="mx-auto max-w-[1201px] px-5 pb-16 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="py-6 text-sm text-label-muted">
        <Link href="/" className={link}>Home</Link>
        {" / "}
        <Link href="/cars-for-sale/" className={link}>Used Cars</Link>
        {" / "}
        <span aria-current="page">{car.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_480px]">
        <div className="car-photo min-w-0 self-start">
          {car.images.length > 0 ? <ProductGallery images={car.images} name={car.name} /> : <div className="aspect-[4/3]" />}
        </div>
        <div>
          <div className="flex items-center gap-3">
            <MakeLogo make={car.make} className="h-9 w-12" />
            <p className="text-sm font-semibold tracking-wide text-brand-red uppercase">{car.make}</p>
          </div>
          <h1 className="mt-1 text-[28px] leading-[1.25] font-bold md:text-[34px]">{car.name}</h1>
          <p className="mt-4 font-price text-[36px] leading-none font-bold">
            {car.price == null ? "Call for price" : money(car.price, car.currency)}
            {car.was != null && <s className="ml-3 text-xl font-normal text-card-muted">{money(car.was, car.currency)}</s>}
          </p>
          {car.summary && <p className="copy mt-4 text-base leading-6 text-charcoal">{car.summary}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            {!quoteOnly && car.price != null && <AddToCart slug={car.slug} name={car.name} image={car.image} price={car.price} oneOff={car.oneOff} availability={car.availability} className="flex-1" />}
            <a href="#enquire" className={`${outline} uppercase`}>Get a quote</a>
            <a href={`mailto:${SITE_EMAIL}`} className={outline}>
              <Mail aria-hidden className="size-4" />
              Email us
            </a>
            <a href={SITE_PHONE_HREF} className={outline}>
              <Phone aria-hidden className="size-4" />
              {SITE_PHONE}
            </a>
          </div>
        </div>
      </div>

      <section aria-labelledby="overview-h" className="mt-14 max-w-[860px]">
        <h2 id="overview-h" className={h2}>Overview</h2>
        <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {specs.map((s) => (
            <li key={s.label} className="flex items-center gap-3 text-sm text-dark">
              <s.icon aria-hidden="true" className="size-4 shrink-0" />
              <span>{s.label}</span>
              <span aria-hidden="true" className="flex-1 border-b border-dotted border-line" />
              <span className="slant bg-dark px-5 py-1 font-bold text-paper">{s.value}</span>
            </li>
          ))}
        </ul>
        {car.price != null && (
          <p className="mt-6 border border-line bg-panel p-5 text-sm leading-6">
            {quoteOnly ? "Availability and price are confirmed with you before any payment." : "Price shown is for the vehicle. Ask us about taxes, registration and delivery before you reserve."}
          </p>
        )}
      </section>

      {item.body && (
        <section aria-labelledby="description-h" className="mt-14 max-w-[860px]">
          <h2 id="description-h" className={`${h2} mb-3`}>Description</h2>
          <div className="rich [&_h2]:!hidden" dangerouslySetInnerHTML={{ __html: clean(item.body) }} />
        </section>
      )}

      <section id="enquire" aria-labelledby="enquire-h" className="mt-14 max-w-[860px] scroll-mt-28">
        <h2 id="enquire-h" className={h2}>Ask about this car</h2>
        <SiteForm kind="quote" defaults={{ interest: car.name.slice(0, 200), message: `I'd like to know if the ${car.name} is still available.` }} />
      </section>

      {neighbours.length > 0 && (
        <nav aria-label="More cars" className="mt-14 flex flex-wrap justify-between gap-4 border-y border-line py-3">
          {neighbours.map((c, i) => (
            <Link key={c.slug} href={`/product/${c.slug}/`} className={`${link} inline-flex min-h-11 items-center text-sm font-semibold`}>
              {i === 0 ? `← ${c.name}` : `${c.name} →`}
            </Link>
          ))}
        </nav>
      )}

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
