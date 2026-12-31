import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { SITE_NAME } from "@/lib/brand";

const POINTS = ["Cars, golf carts, powersports, mowers and parts in one place", "Ask about any listing before you decide", "Reserve online, and we confirm the details before you pay"];

/** Short "about us": photos on the left, text on the right. */
export function AboutIntro({ link = true }: { link?: boolean }) {
  return (
    <section aria-labelledby="about-intro-heading" className="mx-auto mt-16 grid max-w-[1218px] items-center gap-10 px-6 lg:grid-cols-2">
      <div data-reveal="left" className="relative pr-10 pb-10">
        <div className="relative aspect-[4/3] overflow-clip rounded-[14px]">
          <Image src="/images/company/showroom.jpg" alt="Customers shaking hands with a salesperson in a car showroom" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </div>
        <div className="absolute right-0 bottom-0 aspect-[4/3] w-[45%] overflow-clip rounded-[14px] border-4 border-paper shadow-header">
          <Image src="/images/company/keys.jpg" alt="Car key being handed to a new owner" fill sizes="(min-width: 1024px) 260px, 45vw" className="object-cover" />
        </div>
      </div>
      <div data-reveal="right">
        <p className="text-xs font-bold tracking-[0.15em] text-brand-red uppercase">{link ? "About us" : "What we offer"}</p>
        <h2 id="about-intro-heading" className="headline mt-2 text-2xl text-dark md:text-[32px] md:leading-10">Everything you drive or ride, under one roof</h2>
        <p className="mt-4 text-base leading-7 text-dark">
          {SITE_NAME} is a place to shop for used cars, trucks and SUVs, with golf carts, bikes, powersports vehicles, mowers and parts alongside them. Every listing has a way to ask us about it, so you can get your questions answered first.
        </p>
        <ul className="mt-5 space-y-3">
          {POINTS.map((p) => (
            <li key={p} className="flex gap-3 text-base text-dark">
              <span aria-hidden="true" className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-red text-paper">
                <Check className="size-3.5" />
              </span>
              {p}
            </li>
          ))}
        </ul>
        {link && (
          <Link href="/about-us/" className="slant mt-7 inline-flex h-12 items-center gap-2 bg-brand-red px-9 text-sm font-bold text-paper uppercase hover:bg-brand-red-dark focus-visible:underline">
            More about us <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        )}
      </div>
    </section>
  );
}
