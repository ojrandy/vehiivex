"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SITE_EMAIL, SITE_PHONE, SITE_PHONE_HREF } from "@/lib/brand";
import type { NavItem } from "@/lib/site-nav";
import { Wordmark } from "./wordmark";

const focus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-red";
const row = `flex min-h-12 w-full items-center justify-between px-5 text-left text-[15px] font-bold text-dark ${focus}`;

export function MobileDrawer({ nav }: { nav: NavItem[] }) {
  // One section open at a time keeps the list short on a phone.
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Sheet>
      <SheetTrigger aria-label="Open menu" className={`flex size-11 items-center justify-center text-dark ${focus}`}>
        <Menu className="size-7" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="left" showCloseButton={false} className="gap-0 bg-paper p-0 data-[side=left]:w-[min(88vw,360px)]">
        <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-line pr-2 pl-5">
          <SheetClose asChild>
            <Link href="/" className={focus}>
              <Wordmark className="h-[46px]" />
            </Link>
          </SheetClose>
          <SheetClose aria-label="Close menu" className={`flex size-11 items-center justify-center text-dark ${focus}`}>
            <X className="size-6" aria-hidden="true" />
          </SheetClose>
        </div>
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain">
          <ul>
            {[...nav, { label: "Contact Us", href: "/contact-us/" }].map((item: NavItem) => (
              <li key={item.label} className="border-b border-line/50">
                {item.links ? (
                  <>
                    <button type="button" aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)} className={row}>
                      {item.label}
                      <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${open === item.label ? "rotate-180" : ""}`} />
                    </button>
                    {open === item.label && (
                      <ul className="bg-panel py-2">
                        {item.links.map((l) => (
                          <li key={l.href}>
                            <SheetClose asChild>
                              <Link href={l.href} className={`block px-8 py-2.5 text-sm text-dark ${focus}`}>{l.label}</Link>
                            </SheetClose>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <SheetClose asChild>
                    <Link href={item.href} className={row}>{item.label}</Link>
                  </SheetClose>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="shrink-0 border-t border-line py-2">
          <a href={SITE_PHONE_HREF} className={`block px-5 py-2 text-sm font-bold text-brand-red ${focus}`}>{SITE_PHONE}</a>
          <a href={`mailto:${SITE_EMAIL}`} className={`block px-5 py-2 text-sm font-bold text-brand-red ${focus}`}>{SITE_EMAIL}</a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
