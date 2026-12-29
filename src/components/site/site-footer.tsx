import Link from "next/link";
import { SITE_EMAIL, SITE_NAME } from "@/lib/brand";
import { FOOTER_COLUMNS } from "@/lib/site-nav";
import { Wordmark } from "./wordmark";

// Fixed (not new Date()) so the footer stays fully static under cacheComponents. Bump yearly.
const YEAR = 2026;

const wrap = "mx-auto max-w-[1218px] px-6";
const link = "hover:text-brand-red hover:underline focus-visible:outline-2 focus-visible:outline-brand-red";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper text-dark">
      <div className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-[230px_repeat(5,1fr)]`}>
        <div className="col-span-full lg:col-span-1">
          <Link href="/" className="inline-block focus-visible:outline-2 focus-visible:outline-brand-red">
            <Wordmark className="h-[56px]" />
          </Link>
          <a href={`mailto:${SITE_EMAIL}`} className={`mt-4 block text-[13px] break-all ${link}`}>{SITE_EMAIL}</a>
        </div>
        {FOOTER_COLUMNS.map((col, i) => (
          <nav key={col.title} aria-labelledby={`footer-col-${i}`}>
            <h2 id={`footer-col-${i}`} className="text-base font-bold">{col.title}</h2>
            <ul className="mt-5 space-y-1">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`flex min-h-8 items-center text-[13px] ${link}`}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="bg-dark py-2.5 text-[13px] text-paper">
        <p className={wrap}>© {YEAR} {SITE_NAME}. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
