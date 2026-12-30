import Image from "next/image";
import Link from "next/link";
import { Fuel, Gauge, Settings2, TrendingDown } from "lucide-react";
import type { Car } from "@/lib/cars";
import { money } from "@/lib/catalog-types";
import { MakeLogo } from "./make-logo";

export function CarCard({ car, priority }: { car: Car; priority?: boolean }) {
  const href = `/product/${car.slug}/`;
  const facts = [
    { icon: Gauge, text: car.mileage != null ? `${car.mileage.toLocaleString("en-US")} miles` : "Mileage on request" },
    car.fuel ? { icon: Fuel, text: car.fuel } : null,
    car.transmission || car.drivetrain ? { icon: Settings2, text: [car.transmission, car.drivetrain].filter(Boolean).join(" · ") } : null,
  ].filter((f) => f !== null);

  return (
    <article className="relative flex h-full flex-col border border-line bg-paper shadow-card transition-shadow hover:shadow-header">
      <div className="car-photo relative aspect-[15/8] overflow-hidden">
        {car.image && <Image src={car.image} alt="" fill priority={priority} sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 85vw" className="object-cover" />}
        {car.was != null && (
          <span className="absolute top-2.5 left-2.5 flex items-center gap-2 rounded bg-paper px-2.5 py-1 text-[13px] font-bold text-dark shadow-card">
            <TrendingDown aria-hidden="true" className="size-4 text-brand-red" />
            Price Reduced
          </span>
        )}
        {car.availability !== "AVAILABLE" && (
          <span className="absolute top-2.5 right-2.5 rounded bg-dark px-2.5 py-1 text-[13px] font-bold text-paper uppercase">{car.availability.toLowerCase()}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <MakeLogo make={car.make} className="size-8" />
          <h3 className="mr-auto text-base leading-5 font-bold text-dark">
            <Link href={href} className="hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red">
              {car.year} {car.make} {car.model.replace(/-/g, "\u2011")}
            </Link>
          </h3>
          <p className="headline shrink-0 text-right text-lg leading-5 text-dark">
            {car.price == null ? "Call" : money(car.price, car.currency)}
            {car.was != null && <s className="mt-1 block text-xs font-medium text-muted-ink">{money(car.was, car.currency)}</s>}
          </p>
        </div>
        {car.body && <p className="mt-2 text-sm text-muted-ink">{car.body}</p>}
        <ul className="mt-4 space-y-2 border-t border-line/60 pt-4 text-sm text-dark">
          {facts.map((f) => (
            <li key={f.text} className="flex items-center gap-2">
              <f.icon aria-hidden="true" className="size-3.5 shrink-0" />
              {f.text}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <Link
            href={car.source ? href : `${href}#enquire`}
            aria-label={`${car.source ? "View details of" : "Request info about"} the ${car.name}`}
            className="flex min-h-[38px] items-center justify-center rounded-sm border border-brand-red text-sm font-bold text-brand-red uppercase transition-colors hover:bg-brand-red hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
          >
            {car.source ? "View details" : "Request info"}
          </Link>
        </div>
      </div>
    </article>
  );
}
