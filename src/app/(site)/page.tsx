import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronRight, CircleArrowRight } from "lucide-react";
import { BodyTabs } from "@/components/cars/body-tabs";
import { CarCard } from "@/components/cars/car-card";
import { MakeLogo } from "@/components/cars/make-logo";
import { CarRail } from "@/components/cars/car-rail";
import { CarSearch } from "@/components/cars/car-search";
import { TopPicks } from "@/components/cars/top-picks";
import { AboutIntro } from "@/components/company/about-intro";
import { MissionVision } from "@/components/company/mission-vision";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { HeroSlider } from "@/components/home/hero-slider";
import { CategoryGrid } from "@/components/shop/category-grid";
import { ShopCard } from "@/components/shop/shop-card";
import { TrucksAndVans } from "@/components/home/trucks-and-vans";
import { SITE_NAME } from "@/lib/brand";
import { POPULAR_MAKES } from "@/lib/car-types";
import { getCars, makesAndModels, type Car } from "@/lib/cars";
import { findCategory, MOWER_SLUGS } from "@/lib/shop-categories";
import { getShowcase } from "@/lib/showcase";

export const metadata: Metadata = {
  title: `Used Cars, Golf Carts, Mowers & Parts | ${SITE_NAME}`,
  description: "Shop used cars, golf carts, electric and dirt bikes, ATVs, Banshees, go-karts, scooters, mowers and parts. Ask about any listing and reserve it online.",
  alternates: { canonical: "/" },
};

const wrap = "mx-auto max-w-[1218px] px-6";
const h2 = "headline text-2xl text-dark md:text-[28px]";
const redLink = "inline-flex items-center gap-2 font-bold text-brand-red hover:underline focus-visible:outline-2 focus-visible:outline-brand-red";

const HERO_SLIDES = [
  { image: "/images/home/hero-road.jpg", position: "50% 75%", title: "Find your next drive", text: "Quality used cars, SUVs and trucks, ready for the road.", href: "/cars-for-sale/", cta: "Shop all cars" },
  { image: "/images/shop/golf-carts.jpg", position: "50% 60%", title: "Golf carts for every road", text: "New, used and lifted builds, limos and utility carts.", href: "/shop/golf-carts/", cta: "Shop golf carts" },
  { image: "/images/shop/slide-electric.jpg", position: "50% 55%", title: "Built to ride", text: "Electric bikes, dirt bikes, ATVs, Banshees, go-karts and scooters.", href: "/shop/", cta: "Shop powersports" },
  { image: "/images/shop/mowers-hero.jpg", position: "50% 55%", title: "Mowers that work", text: "Zero-turn and walk-behind mowers, engines and attachments.", href: "/shop/zero-turn-mowers/", cta: "Shop mowers" },
  { image: "/images/shop/slide-cars.jpg", position: "50% 65%", title: "Ready to sell your car?", text: "Tell us about it and we will get back to you with the next step.", href: "/sell-my-car/", cta: "Sell my car" },
  { image: "/images/shop/cars-hero.jpg", position: "50% 70%", title: "Seen one you like?", text: "Ask about any vehicle, or reserve it online in a few steps.", href: "/cars-for-sale/", cta: "View listings" },
];

const TIPS = [
  { label: "Budget", title: "Set the full budget first: price, insurance, fuel and upkeep", image: "/images/shop/cars.jpg" },
  { label: "Buying", title: "Check the VIN, service records and open recalls before you commit", image: "/images/shop/car-parts.jpg" },
  { label: "Buying", title: "See it in daylight and test drive it on city streets and at speed", image: "/images/shop/cars-hero.jpg" },
];

// [category, line under the name]
const SHOWCASES: [string, string][] = [
  ["golf-carts", "New and used carts, lifted builds, limos and utility carts."],
  ["electric-bikes", "Sur-Ron, Talaria and E-Ride electric dirt bikes."],
  ["dirt-bikes", "Motocross and trail bikes for every level."],
  ["atvs-utvs", "Sport quads, kids ATVs and side-by-sides."],
  ["banshees", "Two-stroke Yamaha Banshee sport quads."],
  ["mini-bikes-go-karts", "Mini bikes, go-karts and mini jeeps."],
  ["scooters", "City scooters for commuting, errands and weekend rides."],
];
const PART_CATEGORIES = ["car-parts", "golf-cart-parts", "powersports-parts"];
const MOWER_GUIDES = [
  { label: "Which deck size fits your lawn?", href: "/zero-turn-deck-size-guide/" },
  { label: "Checking a used zero-turn before you buy", href: "/used-zero-turn-mower-inspection-checklist/" },
  { label: "Matching a replacement engine", href: "/replacement-mower-engine-fitment-guide/" },
];

const BODY_TABS: { label: string; match: (c: Car) => boolean }[] = [
  { label: "Sedans", match: (c) => c.body === "Sedan" },
  { label: "SUVs", match: (c) => c.body === "SUV" },
  { label: "Trucks", match: (c) => c.body === "Truck" },
  { label: "Hatchbacks", match: (c) => c.body === "Hatchback" },
  { label: "Electric", match: (c) => c.fuel === "Electric" },
  { label: "Hybrid", match: (c) => c.fuel === "Hybrid" },
  { label: "Convertibles", match: (c) => c.body === "Convertible" },
  { label: "Coupes", match: (c) => c.body === "Coupe" },
  { label: "Vans", match: (c) => c.body === "Van" },
  { label: "Wagons", match: (c) => c.body === "Wagon" },
];

// [shown, behind "Show More"]
const SEARCH_LISTS = [
  { title: "Popular Used Sedans", models: [["Toyota", "Camry"], ["Honda", "Accord"], ["Honda", "Civic"], ["Toyota", "Corolla"], ["Nissan", "Altima"], ["Chevrolet", "Malibu"], ["Nissan", "Sentra"]], more: [["Hyundai", "Elantra"], ["Hyundai", "Sonata"], ["Kia", "Forte"], ["Mazda", "Mazda3"]] },
  { title: "Popular Used SUVs", models: [["Toyota", "RAV4"], ["Honda", "CR-V"], ["Ford", "Explorer"], ["Jeep", "Wrangler"], ["Nissan", "Rogue"], ["Mazda", "CX-5"], ["Jeep", "Grand Cherokee"]], more: [["Ford", "Escape"], ["Chevrolet", "Equinox"], ["Subaru", "Outback"], ["Toyota", "Highlander"]] },
  { title: "Popular Used Trucks", models: [["Ford", "F-150"], ["Chevrolet", "Silverado"], ["Ram", "1500"], ["Toyota", "Tacoma"], ["GMC", "Sierra"], ["Toyota", "Tundra"], ["Ram", "2500"]], more: [["Ford", "Ranger"], ["Nissan", "Frontier"], ["Chevrolet", "Colorado"], ["GMC", "Canyon"]] },
];

const MORE_MAKES = ["Mazda", "Volkswagen", "Ram", "Dodge", "BMW", "Mercedes-Benz", "Lexus", "Audi", "Acura", "Tesla"];

const showMore = "mx-auto flex w-fit cursor-pointer list-none items-center gap-2 font-bold text-brand-red hover:underline focus-visible:outline-2 focus-visible:outline-brand-red [&::-webkit-details-marker]:hidden";

function MakeGrid({ makes }: { makes: string[] }) {
  return (
    <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
      {makes.map((make) => (
        <li key={make}>
          <Link href={`/cars-for-sale/?make=${make}`} className="headline flex h-28 flex-col items-center justify-center gap-2 border border-line bg-paper px-2 text-base text-dark transition hover:border-brand-red hover:text-brand-red hover:shadow-card focus-visible:outline-2 focus-visible:outline-brand-red">
            <MakeLogo make={make} className="h-12 w-24" />
            {make}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SearchLinks({ models }: { models: string[][] }) {
  return (
    <ul>
      {models.map(([make, model]) => (
        <li key={model}>
          <Link href={`/cars-for-sale/?make=${make}&model=${model}`} className="flex min-h-9 items-center text-[15px] text-dark hover:text-brand-red hover:underline focus-visible:outline-2 focus-visible:outline-brand-red">
            Used {make} {model}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ModelGrid({ cars }: { cars: Car[] }) {
  return (
    <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {cars.map((c) => (
        <li key={c.slug} className="border border-line">
          <Link href={`/cars-for-sale/?make=${encodeURIComponent(c.make)}&model=${encodeURIComponent(c.model)}`} className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-brand-red">
            <span className="car-photo relative block aspect-[4/3]">
              {c.image && <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 225px, 50vw" className="object-cover" />}
            </span>
            <span className="flex min-h-[72px] items-center gap-2 px-3 text-base font-bold text-dark group-hover:text-brand-red">
              <MakeLogo make={c.make} className="size-8" />
              {c.make} {c.model}
              <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center rounded-full bg-dark text-paper group-hover:bg-brand-red">
                <ChevronRight className="size-3" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function CarSection({ title, cars }: { title: string; cars: Car[] }) {
  if (cars.length === 0) return null;
  return (
    <section aria-label={title} className={`${wrap} mt-16`}>
      <h2 className={`${h2} mb-5`}>{title}</h2>
      <CarRail label={title}>
        {cars.map((c) => (
          <li key={c.slug}>
            <CarCard car={c} />
          </li>
        ))}
      </CarRail>
    </section>
  );
}

export default async function Home() {
  const [cars, { counts, picks, total }] = await Promise.all([getCars(), getShowcase(4)]);
  const available = cars.filter((c) => c.availability !== "SOLD");
  const newest = [...available].sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)) || b.date.localeCompare(a.date)).slice(0, 12);
  const drops = available.filter((c) => c.was != null).slice(0, 12);
  // one card per model
  const models = [...new Map(available.map((c) => [`${c.make} ${c.model}`, c])).values()];
  const deals = available.filter((c) => c.price != null && c.price <= 15000).slice(0, 12);
  // featured cars first
  const carPicks = [...available].filter((c) => c.image).sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 10);

  const showcases = SHOWCASES.flatMap(([slug, text], i) => {
    const category = findCategory(slug);
    return category && picks[slug]?.length ? [<CategoryShowcase key={slug} category={category} text={text} count={counts[slug]} products={picks[slug]} flip={i % 2 === 1} />] : [];
  });

  return (
    <>
      <HeroSlider slides={HERO_SLIDES}>
        <div className="bg-linear-to-b from-paper to-paper/90 px-5 py-6 shadow-header md:slant-lg md:px-[68px]">
          <h1 id="hero-heading" className="headline text-center text-2xl text-dark md:text-[32px]">Shop for Cars, Your Way</h1>
          <CarSearch makes={makesAndModels(available)} />
        </div>
      </HeroSlider>

      <section aria-labelledby="categories-heading" className={`${wrap} mt-16`}>
        <h2 id="categories-heading" className={h2}>Shop {total} Listings by Category</h2>
        <p className="mt-2 mb-6 text-dark" data-reveal="right">Cars come first, and there is much more: carts, bikes, quads, karts, scooters, mowers and parts.</p>
        <CategoryGrid counts={counts} />
      </section>

      <CarSection title="Just Listed" cars={newest} />

      <section aria-labelledby="models-heading" className={`${wrap} mt-16`}>
        <h2 id="models-heading" className={h2}>Popular Models</h2>
        <BodyTabs
          tabs={BODY_TABS.map(({ label, match }) => {
            const found = models.filter(match).slice(0, 10);
            return {
              label,
              content: found.length ? (
                <ModelGrid cars={found} />
              ) : (
                <p className="mt-5 border border-line p-6 text-dark">
                  No {label === "SUVs" ? label : label.toLowerCase()} in stock right now. <Link href="/cars-for-sale/" className="font-bold text-brand-red underline">Tell us what you are looking for</Link>.
                </p>
              ),
            };
          })}
        />
        <p className="mt-6">
          <Link href="/cars-for-sale/" className={redLink}>Shop All Cars <CircleArrowRight aria-hidden="true" className="size-4" /></Link>
        </p>
      </section>

      <TrucksAndVans cars={available} />

      <AboutIntro />

      {showcases.slice(0, 2)}

      <CarSection title="Recent Price Drops" cars={drops} />
      {showcases.slice(2, 4)}

      <CarSection title="Great Deals Under $15,000" cars={deals} />

      <section aria-labelledby="sell-heading" className={`${wrap} mt-16`}>
        <div className="grid overflow-hidden border border-line bg-dark md:grid-cols-[2fr_3fr]">
          <div data-reveal="left" className="relative min-h-[200px]">
            <Image src="/images/shop/cars-hero.jpg" alt="" fill sizes="(min-width: 768px) 470px, 100vw" className="object-cover" />
          </div>
          <div data-reveal="right" className="flex flex-col items-center justify-center gap-5 px-6 py-9 text-center">
            <h2 id="sell-heading" className="headline text-2xl leading-9 text-paper md:text-[28px]">
              Ready to <span className="slant inline-block bg-brand-red px-5">Sell your Car?</span>
              <br />
              Let&apos;s find its next owner!
            </h2>
            <Link href="/sell-my-car/" className="slant inline-flex h-12 items-center gap-2 bg-paper px-10 font-bold text-brand-red uppercase hover:bg-panel focus-visible:underline">
              Sell my car <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {showcases.slice(4)}

      <section aria-labelledby="mowers-heading" className={`${wrap} mt-16`}>
        <h2 id="mowers-heading" className={h2}>Mowers &amp; Outdoor Power Equipment</h2>
        <p className="mt-2 max-w-[760px] text-dark">
          {MOWER_SLUGS.reduce((n, s) => n + (counts[s] ?? 0), 0)} listings from Scag, Grasshopper, Hustler, Ferris, Simplicity and more: zero-turns, walk-behinds, snow blowers, engines and attachments.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4" data-reveal="up">
          {MOWER_SLUGS.flatMap((s) => picks[s]?.slice(0, 1) ?? []).map((p) => (
            <ShopCard key={p.slug} item={p} />
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-x-8">
          {[...MOWER_SLUGS.map((s) => ({ label: findCategory(s)!.name, href: `/shop/${s}/` })), ...MOWER_GUIDES].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`${redLink} min-h-11`}>
                {l.label} <ChevronRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="parts-heading" className={`${wrap} mt-16`}>
        <h2 id="parts-heading" className={h2}>Parts &amp; Accessories</h2>
        <div className="mt-6 grid gap-10 lg:grid-cols-3 lg:gap-5">
          {PART_CATEGORIES.map((slug, i) => (
            <div key={slug} data-reveal={["left", "up", "right"][i]}>
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h3 className="headline text-xl text-dark">{findCategory(slug)?.name}</h3>
                <Link href={`/shop/${slug}/`} className={`${redLink} text-sm`}>All {counts[slug] ?? 0} <ChevronRight aria-hidden="true" className="size-4" /></Link>
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {(picks[slug] ?? []).slice(0, 2).map((p) => (
                  <ShopCard key={p.slug} item={p} />
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6">
          <Link href="/golf-cart-accessories/" className={redLink}>Browse golf cart accessories <CircleArrowRight aria-hidden="true" className="size-4" /></Link>
        </p>
      </section>

      <MissionVision />

      <section aria-labelledby="brands-heading" className={`${wrap} mt-16`}>
        <h2 id="brands-heading" className={h2}>Popular Brands</h2>
        <MakeGrid makes={POPULAR_MAKES} />
        <details className="group mt-8">
          <summary className={showMore}>
            <span className="group-open:hidden">Show More</span>
            <span className="hidden group-open:inline">Show Less</span>
            <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
          </summary>
          <MakeGrid makes={MORE_MAKES} />
        </details>
      </section>

      {carPicks.length > 0 && (
        <section aria-labelledby="picks-heading" className={`${wrap} mt-16`}>
          <h2 id="picks-heading" className={`${h2} mb-5`}>Featured Car List</h2>
          <TopPicks cars={carPicks.map((c) => ({ slug: c.slug, name: c.name, image: c.image!, summary: c.summary }))} />
          <p className="mt-6 text-center">
            <Link href="/cars-for-sale/" className={redLink}>See All Cars for Sale <CircleArrowRight aria-hidden="true" className="size-4" /></Link>
          </p>
        </section>
      )}

      <section aria-labelledby="tips-heading" className={`${wrap} mt-16`}>
        <h2 id="tips-heading" className={h2}>Car Buying Tips &amp; Advice</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {TIPS.map((t) => (
            <li key={t.title}>
              <Link href="/research/" className="group block focus-visible:outline-2 focus-visible:outline-brand-red">
                <span className="relative block aspect-[7/3] md:aspect-[7/4]">
                  <Image src={t.image} alt="" fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" />
                </span>
                <span className="mt-4 block text-[13px] font-bold text-muted-ink">{t.label}</span>
                <span className="mt-1.5 block text-base leading-6 font-bold text-dark group-hover:text-brand-red">{t.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <Link href="/research/" className={redLink}>Find More Tips <CircleArrowRight aria-hidden="true" className="size-4" /></Link>
        </p>
      </section>

      <section aria-labelledby="searches-heading" className={`${wrap} mt-16 mb-16`}>
        <h2 id="searches-heading" className={h2}>Popular Searches</h2>
        <div className="mt-6 grid gap-10 md:grid-cols-3">
          {SEARCH_LISTS.map((list) => (
            <div key={list.title} data-reveal="up">
              <h3 className="headline mb-3 text-xl text-dark">{list.title}</h3>
              <SearchLinks models={list.models} />
            </div>
          ))}
        </div>
        <details className="group mt-6">
          <summary className={showMore}>
            <span className="group-open:hidden">Show More</span>
            <span className="hidden group-open:inline">Show Less</span>
            <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
          </summary>
          <div className="mt-4 grid gap-10 md:grid-cols-3">
            {SEARCH_LISTS.map((list) => (
              <SearchLinks key={list.title} models={list.more} />
            ))}
          </div>
        </details>
      </section>
    </>
  );
}
