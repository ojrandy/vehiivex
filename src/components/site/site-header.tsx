import Link from "next/link";
import { Mail, Phone, Search } from "lucide-react";
import { CartLink } from "@/components/cart/cart-link";
import { SITE_EMAIL, SITE_PHONE, SITE_PHONE_HREF } from "@/lib/brand";
import { money } from "@/lib/catalog-types";
import { findCategory } from "@/lib/shop-categories";
import { getShowcase } from "@/lib/showcase";
import { MENUS, MOBILE_NAV, UTILITY_NAV } from "@/lib/site-nav";
import { MegaMenu, type MegaPanel } from "./mega-menu";
import { MobileDrawer } from "./mobile-drawer";
import { Wordmark } from "./wordmark";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";
const icon = `flex size-11 items-center justify-center text-dark hover:text-brand-red ${focus}`;

export async function SiteHeader() {
  const { counts, picks } = await getShowcase(3);
  const panels: MegaPanel[] = MENUS.map((m) => ({
    label: m.label,
    href: m.href,
    columns: m.columns,
    tiles: m.categories.flatMap((slug) => {
      const c = findCategory(slug);
      return c ? [{ slug, name: c.name, href: slug === "cars" ? "/cars-for-sale/" : `/shop/${slug}/`, image: c.image, count: counts[slug] ?? 0 }] : [];
    }),
    featured: (picks[m.featured] ?? []).map((p) => ({ slug: p.slug, name: p.name, image: p.image!, price: money(p.price!) })),
  }));

  return (
    <>
      <div className="hidden bg-dark text-[13px] text-paper lg:block">
        <div className="mx-auto flex h-9 max-w-[1218px] items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <a href={SITE_PHONE_HREF} className={`flex items-center gap-2 hover:underline ${focus}`}>
              <Phone aria-hidden="true" className="size-3.5" />
              {SITE_PHONE}
            </a>
            <a href={`mailto:${SITE_EMAIL}`} className={`flex items-center gap-2 hover:underline ${focus}`}>
              <Mail aria-hidden="true" className="size-3.5" />
              {SITE_EMAIL}
            </a>
          </div>
          <nav aria-label="Secondary">
            <ul className="flex gap-6">
              {UTILITY_NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`hover:underline ${focus}`}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="mx-auto flex h-[60px] max-w-[1218px] items-center px-2 lg:h-[68px] lg:px-6">
          <div className="lg:hidden">
            <MobileDrawer nav={MOBILE_NAV} />
          </div>
          <Link href="/" className={`mx-auto shrink-0 lg:mx-0 ${focus}`}>
            <Wordmark className="h-[46px] lg:h-[52px]" />
          </Link>

          <MegaMenu panels={panels} />

          <div className="flex items-center gap-1">
            <Link href="/shop/all/" aria-label="Search all products" className={icon}>
              <Search aria-hidden="true" className="size-5" />
            </Link>
            <Link href="/contact-us/" className={`hidden h-10 items-center bg-brand-red px-5 text-sm font-bold whitespace-nowrap text-paper slant hover:bg-brand-red-dark xl:flex ${focus}`}>
              Contact us
            </Link>
            <CartLink />
          </div>
        </div>
      </header>
    </>
  );
}
