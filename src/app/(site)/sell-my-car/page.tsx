import type { Metadata } from "next";
import { PageHero } from "@/components/shop/page-hero";
import { SiteForm } from "@/components/forms/site-form";

export const metadata: Metadata = {
  title: "Sell My Car",
  description: "Tell us about your car and we will get back to you about selling or trading it in.",
  alternates: { canonical: "/sell-my-car/" },
};

const STEPS = [
  { title: "Tell us about the car", text: "Year, make, model, mileage and condition." },
  { title: "We get back to you", text: "We review the details and contact you about next steps." },
  { title: "Meet and inspect", text: "Bring the car, its title and service records so it can be checked." },
];

export default function SellMyCar() {
  return (
    <>
    <PageHero image="/images/company/keys.jpg" title="Sell My Car" text="Tell us about your car and we will get back to you about the next step." />
    <div className="mx-auto max-w-[900px] px-6 py-10">
      <ol className="grid gap-4 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="border border-line p-5 shadow-card">
            <p aria-hidden="true" className="headline text-3xl text-brand-red">{i + 1}</p>
            <h2 className="mt-2 font-bold text-dark">{s.title}</h2>
            <p className="mt-1 text-sm leading-6">{s.text}</p>
          </li>
        ))}
      </ol>
      <h2 className="headline mt-10 text-2xl text-dark">Your car</h2>
      <SiteForm kind="contact" defaults={{ message: "I want to sell my car.\nYear:\nMake:\nModel:\nMileage:\nCondition:" }} />
    </div>
    </>
  );
}
