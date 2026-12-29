"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export type MegaPanel = {
  label: string;
  href: string;
  columns: { title: string; links: { label: string; href: string }[] }[];
  tiles: { slug: string; name: string; href: string; image: string; count: number }[];
  featured: { slug: string; name: string; image: string; price: string }[];
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

/** Desktop navigation. Opens on hover or the arrow button; closes on leave, Escape, link click or focus out. */
export function MegaMenu({ panels }: { panels: MegaPanel[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // a short delay, so crossing the bar with the pointer does not flash every panel
  const show = (label: string | null, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(label), wait);
  };
  const close = () => show(null, 0);

  return (
    <nav
      aria-label="Main"
      className="hidden h-full flex-1 justify-center lg:flex"
      onKeyDown={(e) => e.key === "Escape" && close()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
      onPointerLeave={() => show(null, 180)}
    >
      <ul className="flex h-full items-stretch gap-1 xl:gap-4">
        {panels.map((p, i) => {
          const active = open === p.label;
          const wide = p.tiles.length > 6;
          return (
            <li key={p.label} className="flex items-center" onPointerEnter={(e) => e.pointerType === "mouse" && show(p.label, open ? 60 : 120)}>
              <span className={`relative flex h-full items-center after:absolute after:inset-x-2 after:bottom-0 after:h-[3px] after:origin-left after:bg-brand-red after:transition-transform after:duration-300 ${active ? "after:scale-x-100" : "after:scale-x-0"}`}>
                <Link href={p.href} onClick={close} className={`pl-2 text-sm font-bold whitespace-nowrap ${active ? "text-brand-red" : "text-dark hover:text-brand-red"} ${focus}`}>
                  {p.label}
                </Link>
                <button type="button" aria-expanded={active} aria-controls={`mega-${i}`} aria-label={`${p.label} menu`} onClick={() => show(active ? null : p.label, 0)} className={`flex h-8 w-6 items-center justify-center text-dark ${focus}`}>
                  <ChevronDown aria-hidden="true" className={`size-3.5 transition-transform duration-300 ${active ? "rotate-180 text-brand-red" : ""}`} />
                </button>
              </span>

              {/* always in the page so crawlers see the links; photos load only when opened */}
              <div
                id={`mega-${i}`}
                className={`absolute inset-x-0 top-full max-h-[calc(100svh-120px)] overflow-y-auto border-t border-line bg-paper shadow-header transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none ${active ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
              >
                <div className="mx-auto flex max-w-[1218px] gap-10 px-6 py-7" onClick={(e) => (e.target as Element).closest("a") && close()}>
                  {p.columns.map((c) => (
                    <div key={c.title} className={`w-44 shrink-0 ${active ? "mega-in-left" : ""}`}>
                      <p className="text-xs font-bold tracking-[0.12em] text-muted-ink uppercase">{c.title}</p>
                      <ul className="mt-3">
                        {c.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} className={`block py-1.5 text-sm text-dark transition-[translate,color] duration-200 hover:translate-x-1 hover:text-brand-red ${focus}`}>{l.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <ul className={`grid min-w-0 flex-1 content-start gap-3 ${wide ? "grid-cols-4 xl:grid-cols-6" : "grid-cols-3"} ${active ? "mega-in-up" : ""}`}>
                    {p.tiles.map((t) => (
                      <li key={t.slug}>
                        <Link href={t.href} className={`group block ${focus}`}>
                          <span className="relative block aspect-[4/3] overflow-clip rounded-[10px] bg-panel">
                            {active && <Image src={t.image} alt="" fill sizes="200px" className="object-cover transition-transform duration-500 group-hover:scale-110" />}
                          </span>
                          <span className="mt-2 block text-sm leading-5 font-bold text-dark group-hover:text-brand-red">{t.name}</span>
                          <span className="block text-xs text-muted-ink">{t.count} {t.count === 1 ? "listing" : "listings"}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {p.featured.length > 0 && (
                    <div className={`hidden w-64 shrink-0 border-l border-line/60 pl-6 xl:block ${active ? "mega-in-right" : ""}`}>
                      <p className="text-xs font-bold tracking-[0.12em] text-muted-ink uppercase">Featured</p>
                      <ul className="mt-3 space-y-3">
                        {p.featured.map((f) => (
                          <li key={f.slug}>
                            <Link href={`/product/${f.slug}/`} className={`group flex gap-3 ${focus}`}>
                              <span className="relative size-16 shrink-0 overflow-clip rounded-[8px] bg-panel">
                                {active && <Image src={f.image} alt="" fill sizes="64px" className="object-cover" />}
                              </span>
                              <span className="min-w-0">
                                <span className="line-clamp-2 text-[13px] leading-[18px] text-dark group-hover:text-brand-red">{f.name}</span>
                                <span className="font-price text-sm font-bold">{f.price}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="border-t border-line/60 bg-panel">
                  <div className="mx-auto flex max-w-[1218px] justify-end px-6 py-3">
                    <Link href={p.href} onClick={close} className={`inline-flex items-center gap-2 text-sm font-bold text-brand-red hover:underline ${focus}`}>
                      Shop {p.label === "All Products" ? "everything" : p.label.toLowerCase()} <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
