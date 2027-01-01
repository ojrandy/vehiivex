import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ChevronRight, LayoutGrid, Mail, Phone } from "lucide-react";
import { SITE_EMAIL, SITE_PHONE, SITE_PHONE_HREF, SITE_NAME } from "@/lib/brand";
import { SHOP_CATEGORIES } from "@/lib/shop-categories";
import { getShowcase } from "@/lib/showcase";
import { FOOTER_COLUMNS, LEGAL_NAV } from "@/lib/site-nav";
import { Wordmark } from "./wordmark";

// Fixed (not new Date()) so the footer stays fully static under cacheComponents. Bump yearly.
const YEAR = 2026;

const wrap = "mx-auto max-w-[1218px] px-6";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";
const link = `hover:text-paper hover:underline ${focus}`;

export async function SiteFooter() {
  const { counts, total } = await getShowcase(0);
  return (
    <footer className="bg-dark text-paper">
      <section aria-labelledby="footer-shop" className="border-b border-paper/15">
        <div className={`${wrap} py-10`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="footer-shop" className="headline text-2xl">Explore all {total} listings</h2>
            <Link href="/shop/" className={`inline-flex items-center gap-1 text-sm font-bold ${link}`}>
              Shop everything <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-4 gap-x-3 gap-y-5 md:grid-cols-8">
            {SHOP_CATEGORIES.map((c) => (
              <li key={c.slug} data-reveal="up">
                <Link href={c.slug === "cars" ? "/cars-for-sale/" : `/shop/${c.slug}/`} className={`group block text-center ${focus}`}>
                  <span className="relative mx-auto block size-[72px] overflow-clip rounded-full border-2 border-paper/20 transition-colors group-hover:border-brand-red">
                    <Image src={c.image} alt="" fill sizes="72px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="mt-2 block text-[13px] leading-[17px] font-bold">{c.name}</span>
                  <span className="block text-xs text-paper/60">{counts[c.slug] ?? 0}</span>
                </Link>
              </li>
            ))}
            {/* Sixteenth tile: 16 fills every row at 4 and 8 columns. */}
            <li data-reveal="up">
              <Link href="/shop/" className={`group block text-center ${focus}`}>
                <span className="mx-auto grid size-[72px] place-items-center rounded-full border-2 border-brand-red bg-brand-red/15 transition-colors group-hover:bg-brand-red">
                  <LayoutGrid aria-hidden="true" className="size-6" />
                </span>
                <span className="mt-2 block text-[13px] leading-[17px] font-bold">All listings</span>
                <span className="block text-xs text-paper/60">{total}</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <div className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-3 lg:grid-cols-[1.6fr_repeat(5,1fr)]`}>
        <div className="col-span-full lg:col-span-1">
          <Link href="/" className={`inline-block rounded-[6px] bg-paper p-2 ${focus}`}>
            <Wordmark className="h-[52px]" />
          </Link>
          <p className="mt-4 max-w-[320px] text-sm leading-6 text-paper/75">Used cars, golf carts, electric and dirt bikes, ATVs, scooters, mowers and parts in one place.</p>
          <a href={SITE_PHONE_HREF} className={`mt-4 flex items-center gap-2 text-sm font-bold ${link}`}>
            <Phone aria-hidden="true" className="size-4 shrink-0" />
            {SITE_PHONE}
          </a>
          <a href={`mailto:${SITE_EMAIL}`} className={`mt-3 flex items-center gap-2 text-sm font-bold break-all ${link}`}>
            <Mail aria-hidden="true" className="size-4 shrink-0" />
            {SITE_EMAIL}
          </a>
          <Link href="/contact-us/" className={`slant mt-5 inline-flex h-11 items-center gap-2 bg-brand-red px-8 text-sm font-bold uppercase hover:bg-brand-red-dark ${focus}`}>
            Get in touch
          </Link>
        </div>
        {FOOTER_COLUMNS.map((col, i) => (
          <nav key={col.title} aria-labelledby={`footer-col-${i}`}>
            <h2 id={`footer-col-${i}`} className="border-b-2 border-brand-red pb-2 text-sm font-bold tracking-[0.1em] uppercase">{col.title}</h2>
            <ul className="mt-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`flex min-h-8 items-center text-sm text-paper/75 ${link}`}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-paper/15 text-[13px] text-paper/70">
        <div className={`${wrap} flex flex-col items-center justify-between gap-3 py-4 md:flex-row`}>
          <p>© {YEAR} {SITE_NAME}. All Rights Reserved.</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {LEGAL_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>{l.label}</Link>
              </li>
            ))}
            <li>
              <a href="#main" className={`inline-flex items-center gap-1 ${link}`}>
                Back to top <ArrowUp aria-hidden="true" className="size-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
