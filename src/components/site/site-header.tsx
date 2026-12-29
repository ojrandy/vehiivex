import Link from "next/link";
import { ChevronDown, Mail } from "lucide-react";
import { CartLink } from "@/components/cart/cart-link";
import { MAIN_NAV } from "@/lib/site-nav";
import { MobileDrawer } from "./mobile-drawer";
import { Wordmark } from "./wordmark";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-[60px] max-w-[1218px] items-center px-2 lg:px-6">
        <div className="lg:hidden">
          <MobileDrawer nav={MAIN_NAV} />
        </div>
        <Link href="/" className={`mx-auto shrink-0 lg:mx-0 ${focus}`}>
          <Wordmark className="h-[46px] lg:h-[52px]" />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-10 xl:gap-[50px]">
            {MAIN_NAV.map((item) => (
              <li key={item.label} className="group relative flex h-[60px] items-center">
                <Link href={item.href} className={`flex items-center gap-1 text-sm font-bold text-dark hover:text-brand-red ${focus}`}>
                  {item.label}
                  {item.links && <ChevronDown aria-hidden="true" className="size-3.5" />}
                </Link>
                {item.links && (
                  // Opens on hover and keyboard focus, no JavaScript.
                  <ul className="invisible absolute top-full left-1/2 w-56 -translate-x-1/2 border border-line bg-paper py-2 opacity-0 shadow-header transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {item.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className={`block px-4 py-2 text-sm text-dark hover:bg-panel hover:text-brand-red ${focus}`}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact-us/" className={`hidden h-[42px] items-center rounded-full border border-line pr-4 text-sm font-bold text-dark hover:border-dark lg:flex ${focus}`}>
            <span className="mr-3 flex h-full items-center rounded-full bg-dark px-3 text-paper">
              <Mail aria-hidden="true" className="size-5" />
            </span>
            Contact us
          </Link>
          <CartLink />
        </div>
      </div>
    </header>
  );
}
