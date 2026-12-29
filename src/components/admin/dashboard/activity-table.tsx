"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUp, Download, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { dayText, nice, usd, type LeadRow, type OrderRow } from "@/lib/dashboard-math";
import { STATUS_LABEL } from "@/lib/order-shared";
import { cn } from "@/lib/utils";
import { Panel } from "./panel";

type Row = { key: string; href: string; kind: "Order" | "Lead"; who: string; detail: string; status: string; amount: number | null; day: number; at: number; flag?: string };
type SortKey = "at" | "who" | "amount";
type Sort = { key: SortKey; dir: 1 | -1 };
const SIZE = 8;

const toRows = (orders: OrderRow[], leads: LeadRow[]): Row[] => [
  ...orders.map((o): Row => ({ key: o.id, href: `/admin/orders/${o.id}/`, kind: "Order", who: o.name, detail: `${o.number} · ${o.items.map((i) => i.name).join(", ")}`, status: STATUS_LABEL[o.status as keyof typeof STATUS_LABEL] ?? o.status, amount: o.total, day: o.day, at: o.at })),
  ...leads.map((l): Row => ({ key: l.id, href: `/admin/leads/?lead=${l.id}`, kind: "Lead", who: l.name, detail: `${nice(l.type)} request`, status: nice(l.status), amount: null, day: l.day, at: l.at, flag: l.emailSent ? undefined : "Email failed" })),
];

// Quote every cell, and defuse values a spreadsheet would run as a formula (customer names are untrusted).
const cell = (v: string | number) => `"${String(v).replace(/^[=+\-@\t\r]/, "'$&").replaceAll('"', '""')}"`;

function SortHead({ k, sort, onSort, children, className }: { k: SortKey; sort: Sort; onSort: (s: Sort) => void; children: string; className?: string }) {
  const on = sort.key === k;
  return (
    <th scope="col" aria-sort={on ? (sort.dir === 1 ? "ascending" : "descending") : "none"} className={cn("px-3 py-2 font-medium", className)}>
      <button type="button" onClick={() => onSort({ key: k, dir: on && sort.dir === -1 ? 1 : -1 })} className="inline-flex items-center gap-1 rounded uppercase outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
        {children}
        {on && (sort.dir === 1 ? <ArrowUp className="size-3" aria-hidden /> : <ArrowDown className="size-3" aria-hidden />)}
      </button>
    </th>
  );
}

/** Orders and leads behind the charts, following the same period and filters. */
export function ActivityTable({ today, orders, leads }: { today: string; orders: OrderRow[]; leads: LeadRow[] }) {
  const [tab, setTab] = useState<"All" | "Order" | "Lead">("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>({ key: "at", dir: -1 });
  const [page, setPage] = useState(0);

  const needle = q.trim().toLowerCase();
  const rows = toRows(orders, leads)
    .filter((r) => (tab === "All" || r.kind === tab) && (!needle || `${r.who} ${r.detail} ${r.status}`.toLowerCase().includes(needle)))
    .sort((a, b) => sort.dir * (sort.key === "who" ? a.who.localeCompare(b.who) : (a[sort.key] ?? -1) - (b[sort.key] ?? -1)));
  const pages = Math.max(1, Math.ceil(rows.length / SIZE));
  const at = Math.min(page, pages - 1);

  const exportCsv = () => {
    const lines = [["Type", "Name", "Detail", "Status", "Amount", "Date"], ...rows.map((r) => [r.kind, r.who, r.detail, r.status, r.amount ?? "", dayText(today, r.day)])];
    const url = URL.createObjectURL(new Blob([lines.map((l) => l.map(cell).join(",")).join("\r\n")], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: `activity-${today}.csv` }).click();
    URL.revokeObjectURL(url);
  };

  return (
    <Panel
      title="Activity"
      hint={`${rows.length} ${rows.length === 1 ? "record" : "records"} match the period and filters`}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Record type" className="admin-segment">
            {(["All", "Order", "Lead"] as const).map((t) => (
              <button key={t} type="button" aria-pressed={tab === t} onClick={() => { setTab(t); setPage(0); }}>{t === "All" ? "All" : `${t}s`}</button>
            ))}
          </div>
          <label className="relative">
            <span className="sr-only">Search activity</span>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder="Search" className="h-8 w-44 rounded-lg border bg-card pr-2 pl-8 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          </label>
          <button type="button" onClick={exportCsv} disabled={!rows.length} className="admin-btn"><Download className="size-3.5" aria-hidden /> CSV</button>
        </div>
      }
    >
      <div className="-mx-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-y bg-muted/50 text-left text-[11px] tracking-wide text-muted-foreground uppercase">
            <tr>
              <SortHead k="who" sort={sort} onSort={setSort} className="pl-5">Customer</SortHead>
              <th scope="col" className="px-3 py-2 font-medium">Type</th>
              <th scope="col" className="px-3 py-2 font-medium">Status</th>
              <SortHead k="amount" sort={sort} onSort={setSort} className="text-right">Amount</SortHead>
              <SortHead k="at" sort={sort} onSort={setSort} className="pr-5 text-right">Date</SortHead>
            </tr>
          </thead>
          <tbody>
            {rows.slice(at * SIZE, at * SIZE + SIZE).map((r) => (
              <tr key={`${r.kind}-${r.key}`} className="border-b last:border-0 hover:bg-muted/40">
                <td className="max-w-xs py-2.5 pr-3 pl-5">
                  <Link href={r.href} className="font-semibold underline-offset-4 hover:text-primary hover:underline">{r.who}</Link>
                  <p className="truncate text-xs text-muted-foreground">{r.detail}</p>
                </td>
                <td className="px-3 py-2.5"><Badge variant={r.kind === "Order" ? "info" : "neutral"}>{r.kind}</Badge></td>
                <td className="space-x-1 px-3 py-2.5 whitespace-nowrap">{r.status}{r.flag && <Badge variant="destructive">{r.flag}</Badge>}</td>
                <td className="px-3 py-2.5 text-right tabular-nums">{r.amount === null ? "—" : usd(r.amount)}</td>
                <td className="py-2.5 pr-5 pl-3 text-right whitespace-nowrap text-muted-foreground">{dayText(today, r.day)}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">Nothing matches. Widen the period or clear the filters.</td></tr>}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <div className="mt-3 flex items-center justify-end gap-3 text-xs text-muted-foreground">
          <span>Page {at + 1} of {pages}</span>
          <button type="button" className="admin-btn" disabled={at === 0} onClick={() => setPage(at - 1)}>Previous</button>
          <button type="button" className="admin-btn" disabled={at === pages - 1} onClick={() => setPage(at + 1)}>Next</button>
        </div>
      )}
    </Panel>
  );
}
