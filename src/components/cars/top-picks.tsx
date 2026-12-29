"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Pick = { slug: string; name: string; image: string; summary: string };

const STEP = 42; // visible width of each card waiting behind the front one
const arrow = "absolute top-[38%] flex size-10 items-center justify-center rounded-full border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

/** Stacked slider: the current car in front, the next ones peeking out on the right. */
export function TopPicks({ cars }: { cars: Pick[] }) {
  const [index, setIndex] = useState(0);
  const car = cars[index];
  const waiting = cars.length - 1;
  const go = (dir: number) => setIndex((i) => (i + dir + cars.length) % cars.length);

  return (
    <div className="relative lg:pr-[var(--stack)]" style={{ "--stack": `${waiting * STEP}px` } as React.CSSProperties}>
      <div className="relative z-10 border border-line bg-paper px-5 py-7 md:px-20">
        <div aria-live="polite">
          <h3 className="headline text-center text-xl text-dark md:text-2xl">{car.name}</h3>
          <div className="car-photo relative mx-auto mt-5 aspect-[16/9] max-w-[520px]">
            <Image src={car.image} alt={car.name} fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
          </div>
          <div className="mx-auto mt-6 flex max-w-[640px] flex-wrap items-stretch justify-center">
            <span className="slant headline flex items-center bg-brand-red px-7 text-2xl text-paper">{index + 1}</span>
            <span className="slant headline -ml-2 flex min-h-[62px] flex-1 items-center bg-dark px-7 py-2 text-lg text-paper">{car.name}</span>
            <Link href={`/product/${car.slug}/`} className="slant mt-2 -ml-2 inline-flex min-h-12 items-center gap-2 self-center bg-brand-red px-7 text-sm font-bold text-paper uppercase hover:bg-brand-red-dark focus-visible:underline sm:mt-0">
              View it <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <p className="mx-auto mt-5 line-clamp-3 max-w-[560px] text-sm leading-6">{car.summary}</p>
        </div>
        {waiting > 0 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous car" className={`${arrow} left-3 border-line bg-paper text-dark md:left-5`}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next car" className={`${arrow} right-3 border-brand-red bg-brand-red text-paper md:right-5`}>
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
      </div>
      {Array.from({ length: waiting }, (_, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute bottom-0 hidden overflow-hidden border border-line bg-paper lg:block"
          style={{ right: (waiting - 1 - i) * STEP, width: STEP + 1, top: (i + 1) * 5 }}
        >
          <Image src={cars[(index + i + 1) % cars.length].image} alt="" width={240} height={135} className="absolute top-1/3 right-0 h-[90px] w-[120px] max-w-none object-cover opacity-40" />
        </div>
      ))}
    </div>
  );
}
