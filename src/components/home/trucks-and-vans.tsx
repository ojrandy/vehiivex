import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CarCard } from "@/components/cars/car-card";
import { CarRail } from "@/components/cars/car-rail";
import type { Car } from "@/lib/cars";

const TILES = [
  { body: "Truck", title: "Pickup trucks", text: "For towing, hauling and job sites.", image: "/images/vehicles/pickup-truck.webp", guide: "/used-pickup-truck-buying-guide/" },
  { body: "Van", title: "Vans", text: "For families, crews and covered cargo.", image: "/images/vehicles/cargo-van.webp", guide: "/used-van-buying-guide/" },
];

const link = "inline-flex min-h-11 items-center gap-1 font-bold text-brand-red hover:underline focus-visible:outline-2 focus-visible:outline-brand-red";

export function TrucksAndVans({ cars }: { cars: Car[] }) {
  const found = cars.filter((c) => c.body === "Truck" || c.body === "Van").slice(0, 12);

  return (
    <section aria-labelledby="trucks-vans-heading" className="mx-auto mt-16 max-w-[1218px] px-6">
      <h2 id="trucks-vans-heading" className="headline text-2xl text-dark md:text-[28px]">Trucks &amp; Vans</h2>
      <p className="mt-2 text-dark">Vehicles that earn their keep. Browse what is listed, or tell us what you need.</p>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {TILES.map((t) => (
          <li key={t.body} className="border border-line">
            <Link href={`/cars-for-sale/?body=${t.body}`} className="relative block aspect-[16/10] focus-visible:outline-2 focus-visible:outline-brand-red">
              <Image src={t.image} alt={`Shop used ${t.title.toLowerCase()}`} fill sizes="(min-width: 768px) 575px, 100vw" className="object-cover" />
            </Link>
            <div className="p-4">
              <h3 className="headline text-xl text-dark">{t.title}</h3>
              <p className="mt-1 text-dark">{t.text}</p>
              <p className="mt-2 flex flex-wrap gap-x-6">
                <Link href={`/cars-for-sale/?body=${t.body}`} className={link}>Shop {t.title.toLowerCase()} <ChevronRight aria-hidden="true" className="size-4" /></Link>
                <Link href={t.guide} className={link}>Buying guide <ChevronRight aria-hidden="true" className="size-4" /></Link>
              </p>
            </div>
          </li>
        ))}
      </ul>
      {found.length > 0 && (
        <div className="mt-6">
          <CarRail label="Trucks and vans">
            {found.map((c) => (
              <li key={c.slug}>
                <CarCard car={c} />
              </li>
            ))}
          </CarRail>
        </div>
      )}
    </section>
  );
}
