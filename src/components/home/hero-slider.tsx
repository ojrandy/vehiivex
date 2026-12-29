"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Slide = { image: string; position: string; title: string; text: string; href: string; cta: string };

const DELAY = 7000;
const arrow = "absolute top-[30%] z-10 hidden size-12 items-center justify-center rounded-full border border-paper/60 bg-dark/40 text-paper backdrop-blur-sm transition hover:border-brand-red hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper xl:flex";

/** Full-width crossfading hero. The children (car search) stay put while the slides change. */
export function HeroSlider({ slides, children }: { slides: Slide[]; children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false); // pointer or keyboard is inside
  const go = (dir: number) => setActive((i) => (i + dir + slides.length) % slides.length);

  useEffect(() => {
    if (paused || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // restarts after every change, so a manual click gets the full delay
    const timer = setTimeout(() => setActive((active + 1) % slides.length), DELAY);
    return () => clearTimeout(timer);
  }, [active, paused, held, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate flex min-h-[640px] flex-col justify-end overflow-hidden bg-dark md:min-h-[max(580px,min(720px,calc(100svh-140px)))]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible, select") && setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      {slides.map((s, i) => (
        <div key={s.image} aria-hidden="true" className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}>
          <Image
            src={s.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            style={{ objectPosition: s.position }}
            className={`object-cover motion-safe:transition-transform motion-safe:duration-[8000ms] motion-safe:ease-out ${i === active ? "scale-[1.06]" : "scale-100"}`}
          />
        </div>
      ))}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-dark/65 via-dark/25 to-dark/70" />

      <div className="mx-auto grid w-full max-w-[988px] flex-1 items-center px-6 py-8 text-center">
        {slides.map((s, i) => (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            inert={i !== active}
            className={`col-start-1 row-start-1 transition duration-700 ${i === active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
          >
            <p className="headline text-[34px] leading-[1.1] text-paper drop-shadow-lg md:text-[56px]">{s.title}</p>
            <p className="mx-auto mt-3 max-w-[560px] text-base text-paper drop-shadow md:text-lg">{s.text}</p>
            <Link href={s.href} className="slant mt-6 inline-flex h-12 items-center gap-2 bg-brand-red px-10 font-bold text-paper uppercase hover:bg-brand-red-dark focus-visible:underline">
              {s.cta} <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        ))}
      </div>

      <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className={`${arrow} left-6`}>
        <ChevronLeft aria-hidden="true" className="size-6" />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next slide" className={`${arrow} right-6`}>
        <ChevronRight aria-hidden="true" className="size-6" />
      </button>

      <div className="mx-auto w-full max-w-[1012px] px-3">{children}</div>

      <div className="flex items-center justify-center gap-2 py-3">
        {slides.map((s, i) => (
          <button key={s.title} type="button" onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}: ${s.title}`} aria-current={i === active} className="group flex h-8 w-12 items-center focus-visible:outline-2 focus-visible:outline-paper">
            <span className={`slant h-1.5 w-full transition-colors ${i === active ? "bg-brand-red" : "bg-paper/50 group-hover:bg-paper"}`} />
          </button>
        ))}
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className="ml-2 flex size-8 items-center justify-center rounded-full border border-paper/60 text-paper hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-paper">
          {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
        </button>
      </div>
    </section>
  );
}
