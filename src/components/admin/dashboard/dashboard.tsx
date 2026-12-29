"use client";

import Link from "next/link";
import { useCallback, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowRight, CheckCircle2, CircleDollarSign, Inbox, RefreshCw, ShoppingBag, Wallet, X } from "lucide-react";
import {
  change, daily, dayText, filterLeads, filterOrders, HISTORY_DAYS, METRICS, nice, previousRange, sum, usd, usdShort, VIEW_DAYS,
  type DashboardData, type Filters, type Metric, type Range,
} from "@/lib/dashboard-math";
import { STATUS_LABEL } from "@/lib/order-shared";
import { cn } from "@/lib/utils";
import { ActivityTable } from "./activity-table";
import { BarPanel } from "./bar-panel";
import { Heatmap } from "./heatmap";
import { KpiTile } from "./kpi-tile";
import { LEAD_TYPES, LeadDonut } from "./lead-donut";
import { Pipeline } from "./pipeline";
import { RangeBrush } from "./range-brush";
import { ResponseGauge } from "./response-gauge";
import { StockTreemap } from "./stock-treemap";
import { TrendChart } from "./trend-chart";

const PRESETS = [{ label: "7D", days: 7 }, { label: "30D", days: 30 }, { label: "90D", days: 90 }, { label: "12M", days: VIEW_DAYS }];
const lastDays = (days: number): Range => [HISTORY_DAYS - days, HISTORY_DAYS - 1];
const BANDS = [0, 500, 1_000, 2_500, 5_000, 10_000, 20_000, 40_000, Infinity];
const KPI_ICONS = { booked: CircleDollarSign, collected: Wallet, orders: ShoppingBag, leads: Inbox } as const;

/** Owns the period and the filters; every panel reads them, so one click moves the whole page. */
export function Dashboard({ data, greeting }: { data: DashboardData; greeting: string }) {
  const [range, setRange] = useState<Range>(() => lastDays(30));
  const [filters, setFilters] = useState<Filters>({});
  const [metric, setMetric] = useState<Metric>("booked");
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();

  const setStatus = useCallback((status?: string) => setFilters((f) => ({ ...f, status })), []);
  const setType = useCallback((type?: string) => setFilters((f) => ({ ...f, type })), []);
  const zoom = useCallback((r: Range) => setRange(r), []);

  const prev = previousRange(range);
  const orders = useMemo(() => filterOrders(data.orders, range, filters), [data.orders, range, filters]);
  const leads = useMemo(() => filterLeads(data.leads, range, filters), [data.leads, range, filters]);

  // Charts read the filtered rows for every day, then cut their own window (this period and the one before).
  const everything: Range = useMemo(() => [0, HISTORY_DAYS - 1], []);
  const allOrders = useMemo(() => filterOrders(data.orders, everything, filters), [data.orders, everything, filters]);
  const allLeads = useMemo(() => filterLeads(data.leads, everything, filters), [data.leads, everything, filters]);
  const year = useMemo(() => {
    const leadDays = daily("leads", [], data.leads.filter((l) => l.status !== "SPAM"), lastDays(VIEW_DAYS));
    return daily("orders", data.orders, [], lastDays(VIEW_DAYS)).map((n, i) => n + leadDays[i]);
  }, [data]);

  const kpis = (Object.keys(METRICS) as Metric[]).map((m) => {
    const now = daily(m, allOrders, allLeads, range);
    const before = daily(m, allOrders, allLeads, prev);
    const total = sum(now);
    const booked = orders.filter((o) => o.status !== "CANCELLED");
    const value = sum(booked.map((o) => o.total));
    const note =
      m === "booked" ? (booked.length ? `${usd(value / booked.length)} average order` : "No orders yet")
      : m === "collected" ? (value ? `${Math.round((sum(booked.map((o) => o.paid)) / value) * 100)}% of booked` : "Paid against orders")
      : m === "orders" ? `${booked.filter((o) => o.status === "PAID" || o.status === "DISPATCHED" || o.status === "DELIVERED").length} fully paid`
      : `${leads.filter((l) => l.status === "NEW").length} still new`;
    return { m, note, delta: change(total, sum(before)), spark: now, value: METRICS[m].money ? usd(total) : total.toLocaleString("en-US") };
  });

  // Each breakdown ignores its own filter, so the chosen slice stays in context.
  const donutCounts = useMemo(() => {
    const base = filterLeads(data.leads, range, { ...filters, type: undefined });
    return LEAD_TYPES.map((t) => base.filter((l) => l.type === t).length);
  }, [data.leads, range, filters]);
  const pipelineOrders = useMemo(() => filterOrders(data.orders, range, { ...filters, status: undefined }), [data.orders, range, filters]);
  const heatEvents = useMemo(() => [...filterOrders(data.orders, range, { ...filters, slot: undefined }), ...filterLeads(data.leads, range, { ...filters, slot: undefined })], [data, range, filters]);

  const topItems = useMemo(() => {
    const qty = new Map<string, number>();
    for (const o of orders) if (o.status !== "CANCELLED") for (const i of o.items) qty.set(i.name, (qty.get(i.name) ?? 0) + i.qty);
    return [...qty].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value).slice(0, 8);
  }, [orders]);
  const priceBands = useMemo(
    () => BANDS.slice(0, -1).map((from, i) => {
      const to = BANDS[i + 1];
      return { label: to === Infinity ? `${usdShort(from)}+` : `${usdShort(from)}–${usdShort(to)}`, value: data.prices.filter((p) => p >= from && p < to).length };
    }),
    [data.prices],
  );

  const chips = [
    filters.status && { label: `Stage: ${STATUS_LABEL[filters.status as keyof typeof STATUS_LABEL]}`, clear: () => setStatus(undefined) },
    filters.type && { label: `Lead type: ${nice(filters.type)}`, clear: () => setType(undefined) },
    filters.slot && { label: `Time: ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][filters.slot.weekday]} ${filters.slot.hour * 2}:00–${filters.slot.hour * 2 + 2}:00`, clear: () => setFilters((f) => ({ ...f, slot: undefined })) },
  ].filter(Boolean) as { label: string; clear: () => void }[];

  const q = data.queue;
  const tasks = [
    { n: q.receipts, one: "receipt to check", many: "receipts to check", href: "/admin/orders/?status=PROOF_SUBMITTED" },
    { n: q.unpriced, one: "paid order needs a delivery fee", many: "paid orders need a delivery fee", href: "/admin/orders/?delivery=unpriced" },
    { n: q.newOrders, one: "new order to confirm", many: "new orders to confirm", href: "/admin/orders/?status=NEW" },
    { n: q.expiredHolds, one: "expired hold", many: "expired holds", href: "/admin/orders/?status=AWAITING_PAYMENT" },
    { n: q.newLeads, one: "lead waiting for a reply", many: "leads waiting for a reply", href: "/admin/leads/?status=NEW" },
    { n: q.failedEmails, one: "lead whose email failed", many: "leads whose email failed", href: "/admin/leads/?status=NEW" },
  ].filter((t) => t.n > 0);

  const days = range[1] - range[0] + 1;
  const h = data.health;
  const units = data.availability.AVAILABLE + data.availability.RESERVED + data.availability.SOLD;

  return (
    <div className="space-y-4">
      <header className="admin-hero relative overflow-hidden rounded-2xl p-5 text-admin-nav-ink md:p-7">
        <div className="relative flex flex-wrap items-end gap-4">
          <div className="mr-auto">
            <p className="text-xs font-semibold tracking-[0.18em] text-admin-nav-muted uppercase">{dayText(data.today, HISTORY_DAYS - 1)} · Overview</p>
            <h1 className="headline mt-1 text-3xl md:text-4xl">{greeting}.</h1>
            <p className="mt-1 text-sm text-admin-nav-muted">{dayText(data.today, range[0])} – {dayText(data.today, range[1])} · {days} {days === 1 ? "day" : "days"}, compared with the {days} before</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Period" className="admin-segment admin-segment-dark">
              {PRESETS.map((p) => (
                <button key={p.label} type="button" aria-pressed={days === p.days && range[1] === HISTORY_DAYS - 1} onClick={() => setRange(lastDays(p.days))}>{p.label}</button>
              ))}
            </div>
            <button type="button" onClick={() => startRefresh(() => router.refresh())} disabled={refreshing} className="flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground outline-none hover:bg-admin-red-bright focus-visible:ring-2 focus-visible:ring-white disabled:opacity-70">
              <RefreshCw className={cn("size-4", refreshing && "animate-spin")} aria-hidden /> Refresh
            </button>
          </div>
        </div>
      </header>

      <section aria-label="Needs your attention" className="admin-panel flex flex-wrap items-center gap-2 px-4 py-3">
        {tasks.length ? (
          <>
            <span className="mr-1 flex items-center gap-2 text-sm font-semibold"><AlertTriangle className="size-4 text-warning" aria-hidden /> Needs you</span>
            {tasks.map((t) => (
              <Link key={t.one} href={t.href} className="group flex items-center gap-2 rounded-full border bg-card py-1 pr-2.5 pl-1 text-sm outline-none hover:border-primary focus-visible:ring-2 focus-visible:ring-ring">
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground tabular-nums">{t.n}</span>
                {t.n === 1 ? t.one : t.many}
                <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden />
              </Link>
            ))}
          </>
        ) : (
          <span className="flex items-center gap-2 text-sm"><CheckCircle2 className="size-4 text-success" aria-hidden /> You are all caught up. No orders, receipts or leads are waiting.</span>
        )}
      </section>

      <section aria-label="Period selector" className="admin-panel px-5 py-3">
        <RangeBrush today={data.today} values={year} range={range} onChange={setRange} />
      </section>

      <div aria-live="polite">
        {chips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">Filtered by</span>
            {chips.map((c) => (
              <button key={c.label} type="button" onClick={c.clear} aria-label={`Remove filter ${c.label}`} className="flex items-center gap-1.5 rounded-full bg-admin-bar py-1 pr-2 pl-3 text-xs font-medium text-admin-nav-ink outline-none hover:bg-primary focus-visible:ring-2 focus-visible:ring-ring">
                {c.label} <X className="size-3.5" aria-hidden />
              </button>
            ))}
            <button type="button" onClick={() => setFilters({})} className="text-xs font-medium text-primary underline-offset-4 hover:underline">Clear all</button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <KpiTile key={k.m} label={METRICS[k.m].label} value={k.value} delta={k.delta} note={k.note} spark={k.spark} icon={KPI_ICONS[k.m]} active={metric === k.m} onSelect={() => setMetric(k.m)} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <TrendChart className="xl:col-span-2" today={data.today} metric={metric} onMetric={setMetric} orders={allOrders} leads={allLeads} range={range} onZoom={zoom} />
        <LeadDonut counts={donutCounts} selected={filters.type} onSelect={setType} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Pipeline className="xl:col-span-2" orders={pipelineOrders} selected={filters.status} onSelect={setStatus} />
        <ResponseGauge followed={leads.filter((l) => l.status !== "NEW").length} total={leads.length} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Heatmap events={heatEvents} selected={filters.slot} onSelect={(slot) => setFilters((f) => ({ ...f, slot }))} />
        <BarPanel horizontal title="Most ordered" hint="Units on orders in this period" unit="Units" rows={topItems} empty="No items ordered in this period." />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <StockTreemap className="xl:col-span-2" stock={data.stock} />
        <BarPanel horizontal title="Price spread" hint="Live listings by price" unit="Listings" rows={priceBands} empty="No priced products yet." />
      </div>

      <section aria-label="Catalog health" className="admin-panel grid grid-cols-2 gap-px overflow-hidden bg-border md:grid-cols-4">
        {[
          { label: "Live products", value: h.live, note: `${h.drafts} drafts`, href: "/admin/products/" },
          { label: "Reserved / sold", value: `${data.availability.RESERVED} / ${data.availability.SOLD}`, note: `of ${units} live`, href: "/admin/products/" },
          { label: "Missing price or photo", value: h.noPrice + h.noPhoto, note: `${h.noPrice} no price · ${h.noPhoto} no photo`, href: "/admin/products/" },
          { label: "Content live", value: h.posts + h.locations, note: `${h.posts} posts · ${h.locations} locations`, href: "/admin/posts/" },
        ].map((s) => (
          <Link key={s.label} href={s.href} className="bg-card p-4 outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
            <span className="text-xs text-muted-foreground">{s.label}</span>
            <span className="headline block text-2xl tabular-nums">{s.value}</span>
            <span className="text-xs text-muted-foreground">{s.note}</span>
          </Link>
        ))}
      </section>

      <ActivityTable today={data.today} orders={orders} leads={leads} />
    </div>
  );
}
