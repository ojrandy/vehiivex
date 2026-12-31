import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shop/page-hero";

export const metadata: Metadata = {
  title: "Used Car Buying Advice",
  description: "A short guide to budgeting, checking and buying a used car.",
  alternates: { canonical: "/research/" },
};

const GUIDES = [
  { title: "Set the full budget first", points: ["Add insurance, registration, taxes, fuel and upkeep to the price.", "Keep some money back for the first service and any early repairs.", "If you borrow, compare the total repaid, not only the monthly payment."] },
  { title: "Choose the right body style", points: ["Sedans are efficient and comfortable for daily commuting.", "SUVs give you space and, on some models, all-wheel drive.", "Trucks are for towing and hauling; check the rated limits."] },
  { title: "Check the history", points: ["Ask for the VIN before you commit and look up open recalls.", "Read the title: salvage or rebuilt titles affect value and insurance.", "Ask for service records and how many owners the car has had."] },
  { title: "Inspect and test drive", points: ["View the car in daylight and check panels, tyres and fluids.", "Drive it cold, in town and at speed, and listen for noises.", "Have an independent mechanic inspect it if you are unsure."] },
  { title: "Buying a used pickup", points: ["Read the tow and payload labels for that exact truck, not the brochure maximum.", "Look for frame rust, bed damage and signs of heavy towing.", "On four-wheel drive, test every setting before you buy."] },
  { title: "Buying a used van", points: ["Measure your longest load, or count your seats, before you shop.", "Open and close every sliding and rear door.", "Check the cargo floor for rust and the service records for short oil-change gaps."] },
  { title: "Buying a mower", points: ["Pick the deck width from your narrowest gate and your acreage.", "On a used machine, check hours, hydraulics and the underside of the deck.", "Match shaft and mounting before ordering a replacement engine."] },
  { title: "Before you pay", points: ["Get the price, fees and what is included in writing.", "Confirm the seller can transfer a clear title.", "Keep a receipt for every payment."] },
];

export default function Research() {
  return (
    <>
    <PageHero image="/images/company/workshop.jpg" title="Car Buying Tips & Advice" text="Budget, body style, history, test drive and payment." />
    <div className="mx-auto max-w-[900px] px-6 py-10">
      {GUIDES.map((g) => (
        <section key={g.title} className="mt-6 border border-line p-6 shadow-card">
          <h2 className="headline text-xl text-dark">{g.title}</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 leading-7">
            {g.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>
      ))}
      <p className="mt-8">
        <Link href="/cars-for-sale/" className="font-bold text-brand-red hover:underline">Shop all cars</Link>
      </p>
    </div>
    </>
  );
}
