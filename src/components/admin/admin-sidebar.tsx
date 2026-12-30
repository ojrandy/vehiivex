"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { FileText, Gauge, Inbox, Landmark, MapPin, Menu, Newspaper, Package, PanelLeftClose, PanelLeftOpen, Plus, Settings, ShoppingBag, Truck, type LucideIcon } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SITE_NAME } from "@/lib/brand";
import { cn } from "@/lib/utils";

type Item = { href: string; label: string; icon: LucideIcon; badge?: "leads" | "orders"; add?: string };
const GROUPS: { title: string; items: Item[] }[] = [
  { title: "Overview", items: [{ href: "/admin/", label: "Dashboard", icon: Gauge }] },
  {
    title: "Sales",
    items: [
      { href: "/admin/orders/", label: "Orders", icon: ShoppingBag, badge: "orders" },
      { href: "/admin/shipments/", label: "Shipments", icon: Truck, add: "/admin/shipments/new/" },
      { href: "/admin/leads/", label: "Leads", icon: Inbox, badge: "leads" },
      { href: "/admin/payments/", label: "Payments", icon: Landmark },
    ],
  },
  {
    title: "Catalog & content",
    items: [
      { href: "/admin/products/", label: "Products", icon: Package, add: "/admin/products/new/" },
      { href: "/admin/posts/", label: "Posts", icon: Newspaper, add: "/admin/posts/new/" },
      { href: "/admin/pages/", label: "Pages", icon: FileText },
      { href: "/admin/locations/", label: "Locations", icon: MapPin, add: "/admin/locations/new/" },
    ],
  },
  { title: "System", items: [{ href: "/admin/settings/", label: "Settings", icon: Settings }] },
];

const trim = (s: string) => s.replace(/\/$/, "");

type Badges = { badge: ReactNode; ordersBadge: ReactNode };

function NavList({ badge, ordersBadge, folded }: Badges & { folded?: boolean }) {
  const path = trim(usePathname());
  return (
    <div className="space-y-4 px-3 py-4">
      {GROUPS.map((group) => (
        <div key={group.title}>
          <p className={cn("px-3 pb-1 text-[10px] font-semibold tracking-[0.16em] text-admin-nav-muted/70 uppercase", folded && "sr-only")}>{group.title}</p>
          <ul className="space-y-0.5">
            {group.items.map((it) => {
              const active = it.href === "/admin/" ? path === "/admin" : path.startsWith(trim(it.href));
              return (
                <li key={it.href} className="group relative flex items-center">
                  <Link
                    href={it.href}
                    aria-current={active ? "page" : undefined}
                    title={folded ? it.label : undefined}
                    className={cn(
                      "flex min-h-10 min-w-0 flex-1 items-center gap-3 rounded-lg px-3 text-sm font-medium text-admin-nav-muted outline-none transition-colors hover:bg-admin-nav-hover hover:text-admin-nav-ink focus-visible:ring-2 focus-visible:ring-ring",
                      active && "admin-nav-on bg-primary text-white hover:bg-primary hover:text-white",
                      folded && "justify-center px-0",
                    )}
                  >
                    <it.icon className="size-[18px] shrink-0" aria-hidden />
                    <span className={cn("flex-1 truncate", folded && "sr-only")}>{it.label}</span>
                    {it.badge && <span className={cn(folded && "absolute -top-1 -right-1 scale-75", active && "[&>span]:bg-white [&>span]:text-primary")}>{it.badge === "orders" ? ordersBadge : badge}</span>}
                  </Link>
                  {it.add && !folded && (
                    <Link href={it.add} aria-label={`Add to ${it.label.toLowerCase()}`} title={`Add to ${it.label.toLowerCase()}`} className={cn("absolute right-1.5 grid size-7 place-items-center rounded-md opacity-0 outline-none group-focus-within:opacity-100 group-hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:opacity-100", active ? "text-white hover:bg-white/20" : "text-admin-nav-ink hover:bg-white/10")}>
                      <Plus className="size-4" aria-hidden />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Brand({ folded }: { folded?: boolean }) {
  return (
    <Link href="/admin/" className="flex h-16 shrink-0 items-center justify-center border-b border-white/10 px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
      {folded ? (
        <span aria-label={SITE_NAME} className="headline grid size-9 place-items-center bg-primary text-lg text-white slant-sm">V</span>
      ) : (
        <Image src="/images/brand/logo-on-dark.png" alt={SITE_NAME} width={1751} height={851} priority className="h-12 w-auto" />
      )}
    </Link>
  );
}

const KEY = "admin-menu-folded";
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

/** Desktop menu. "Collapse" folds it to icons and is remembered in the browser. */
export function Sidebar({ badge, ordersBadge }: Badges) {
  const folded = useSyncExternalStore(subscribe, () => localStorage.getItem(KEY) === "1", () => false);
  const toggle = () => {
    localStorage.setItem(KEY, folded ? "0" : "1");
    listeners.forEach((l) => l());
  };
  return (
    <div className={cn("sticky top-0 flex h-screen flex-col transition-[width] duration-300", folded ? "w-[72px]" : "w-60")}>
      <Brand folded={folded} />
      <nav aria-label="Admin" className="min-h-0 flex-1 overflow-y-auto">
        <NavList badge={badge} ordersBadge={ordersBadge} folded={folded} />
      </nav>
      <button type="button" onClick={toggle} aria-pressed={folded} className="flex h-12 shrink-0 items-center justify-center gap-2 border-t border-white/10 text-[13px] text-admin-nav-muted outline-none hover:text-admin-nav-ink focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
        {folded ? <PanelLeftOpen className="size-4" aria-hidden /> : <PanelLeftClose className="size-4" aria-hidden />}
        <span className={cn(folded && "sr-only")}>Collapse menu</span>
      </button>
    </div>
  );
}

/** Below lg the menu lives in a drawer opened from the top bar. */
export function MobileNav({ badge, ordersBadge }: Badges) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button type="button" aria-label="Open menu" className="grid size-9 shrink-0 place-items-center rounded-lg outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring lg:hidden">
          <Menu className="size-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 max-w-[85vw] gap-0 overflow-y-auto border-0 bg-admin-nav p-0 text-admin-nav-ink sm:max-w-64 [&>button]:text-admin-nav-ink">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Admin navigation</SheetDescription>
        <div onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
          <Brand />
          <nav aria-label="Admin">
            <NavList badge={badge} ordersBadge={ordersBadge} />
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}
