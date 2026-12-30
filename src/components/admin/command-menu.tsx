"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type KeyboardEvent } from "react";
import { CornerDownLeft, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const COMMANDS = [
  ["Dashboard", "/admin/"],
  ["Orders", "/admin/orders/"],
  ["Receipts to check", "/admin/orders/?status=PROOF_SUBMITTED"],
  ["Shipments", "/admin/shipments/"],
  ["New shipment", "/admin/shipments/new/"],
  ["Payments", "/admin/payments/"],
  ["Leads", "/admin/leads/"],
  ["New leads", "/admin/leads/?status=NEW"],
  ["Products", "/admin/products/"],
  ["Add a product", "/admin/products/new/"],
  ["Posts", "/admin/posts/"],
  ["Write a post", "/admin/posts/new/"],
  ["Pages", "/admin/pages/"],
  ["Locations", "/admin/locations/"],
  ["Add a location", "/admin/locations/new/"],
  ["Settings", "/admin/settings/"],
] as const;

// Typed text can also be searched for inside a list.
const SEARCHES = [["orders", "/admin/orders/"], ["shipments", "/admin/shipments/"], ["leads", "/admin/leads/"], ["products", "/admin/products/"]] as const;

/** Ctrl+K / ⌘K: jump to any admin screen, or search orders, leads and products. */
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const needle = q.trim();
  const items = [
    ...COMMANDS.filter(([label]) => label.toLowerCase().includes(needle.toLowerCase())).map(([label, href]) => ({ label, href: href as string })),
    ...(needle ? SEARCHES.map(([what, href]) => ({ label: `Search ${what} for “${needle}”`, href: `${href}?q=${encodeURIComponent(needle)}` })) : []),
  ];
  const active = Math.min(at, items.length - 1);

  const change = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setQ("");
      setAt(0);
    }
  };
  const go = (href: string) => {
    change(false);
    router.push(href);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setAt((active + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length);
    } else if (e.key === "Enter" && items[active]) {
      e.preventDefault();
      go(items[active].href);
    }
  };

  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogTrigger asChild>
        <button type="button" className="flex h-9 min-w-0 items-center gap-2 rounded-lg border bg-muted/60 px-3 text-sm text-muted-foreground outline-none hover:border-admin-chrome focus-visible:ring-2 focus-visible:ring-ring sm:w-72">
          <Search className="size-4 shrink-0" aria-hidden />
          <span className="hidden truncate sm:inline">Search or jump to…</span>
          <span className="sr-only sm:hidden">Search or jump to</span>
          <kbd className="ml-auto hidden rounded border bg-card px-1.5 text-[11px] font-medium sm:inline">Ctrl K</kbd>
        </button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="top-24 max-w-lg translate-y-0 gap-0 overflow-hidden p-0">
        <DialogTitle className="sr-only">Search or jump to</DialogTitle>
        <DialogDescription className="sr-only">Type to filter, use the arrow keys and press Enter.</DialogDescription>
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={items[active] ? `command-${active}` : undefined}
          aria-label="Search or jump to"
          value={q}
          onChange={(e) => { setQ(e.target.value); setAt(0); }}
          onKeyDown={onKeyDown}
          placeholder="Where to?"
          className="h-12 w-full border-b bg-card px-4 text-sm outline-none"
        />
        <ul id="command-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
          {items.map((item, i) => (
            <li
              key={item.href + item.label}
              id={`command-${i}`}
              role="option"
              aria-selected={i === active}
              ref={i === active ? (el) => el?.scrollIntoView({ block: "nearest" }) : undefined}
              onMouseEnter={() => setAt(i)}
              onClick={() => go(item.href)}
              className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-sm", i === active && "bg-primary text-primary-foreground")}
            >
              <span className="truncate">{item.label}</span>
              {i === active && <CornerDownLeft className="size-4 shrink-0" aria-hidden />}
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
