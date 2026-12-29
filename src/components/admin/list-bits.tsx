import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** "All | Published | Drafts" pills above a list table, each with its count. */
export function StatusTabs({ items }: { items: { label: string; count: number; href: string; active: boolean }[] }) {
  return (
    <nav aria-label="Filter by status" className="mb-3">
      <ul className="flex flex-wrap gap-1.5 text-[13px]">
        {items.map((i) => (
          <li key={i.label}>
            <Link href={i.href} aria-current={i.active ? "page" : undefined} className={cn("flex items-center gap-1.5 rounded-full border bg-card py-1 pr-1.5 pl-3 font-medium outline-none hover:border-primary focus-visible:ring-2 focus-visible:ring-ring", i.active && "border-admin-bar bg-admin-bar text-white hover:border-admin-bar")}>
              {i.label}
              <span className={cn("rounded-full bg-muted px-1.5 text-[11px] text-muted-foreground tabular-nums", i.active && "bg-primary text-white")}>{i.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Small links under a row title. Always visible, so they work on touch screens and with the keyboard. */
export function RowActions({ children }: { children: ReactNode }) {
  return <div className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs font-normal [&_a]:text-primary [&_a]:underline-offset-4 [&_a:hover]:underline">{children}</div>;
}
