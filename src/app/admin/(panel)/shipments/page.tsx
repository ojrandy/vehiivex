import Link from "next/link";
import { StatusTabs } from "@/components/admin/list-bits";
import { PageHeader } from "@/components/admin/page-header";
import { Pager } from "@/components/admin/pager";
import { EmptyRow, TableCard } from "@/components/admin/ui-bits";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Prisma, ShipmentStatus } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { FINAL, STATUS_NAME, STATUSES } from "@/lib/tracking";
import { requireAdmin } from "@/server/admin";
import { routeOf } from "@/server/shipments";

const PAGE_SIZE = 25;
/** A live shipment with nothing posted for this long is flagged. */
const STALE_DAYS = 3;
const fmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/New_York" });
const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const staleBefore = () => new Date(Date.now() - STALE_DAYS * 86_400_000);
const TONE: Record<ShipmentStatus, "info" | "warning" | "success" | "neutral" | "destructive"> = {
  BOOKED: "info", COLLECTED: "info", AT_PORT: "info", IN_TRANSIT: "info", ARRIVED: "info", CUSTOMS: "warning",
  OUT_FOR_DELIVERY: "success", DELIVERED: "neutral", ON_HOLD: "destructive", DELAYED: "warning", CANCELLED: "neutral",
};

export default async function ShipmentsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const status = STATUSES.find((s) => s === sp.status);
  const stale = sp.stale === "1" ? "1" : undefined;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const page = Math.min(10_000, Math.max(1, Number(sp.page) || 1));
  const cutoff = staleBefore();
  const staleWhere: Prisma.ShipmentWhereInput = { status: { notIn: FINAL }, events: { none: { createdAt: { gt: cutoff } } } };
  const where: Prisma.ShipmentWhereInput = {
    ...(stale ? staleWhere : status ? { status } : {}),
    ...(q ? { OR: (["number", "customerName", "customerEmail", "description"] as const).map((k) => ({ [k]: { contains: q, mode: "insensitive" as const } })) } : {}),
  };
  const [rows, total, groups, staleCount] = await Promise.all([
    db.shipment.findMany({ where, orderBy: { updatedAt: "desc" }, take: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE, include: { events: { where: { voidedAt: null }, orderBy: { occurredAt: "desc" }, take: 1 } } }),
    db.shipment.count({ where }),
    db.shipment.groupBy({ by: ["status"], _count: { _all: true } }),
    db.shipment.count({ where: staleWhere }),
  ]);
  const count = (s: ShipmentStatus) => groups.find((g) => g.status === s)?._count._all ?? 0;
  const href = (s?: string) => `/admin/shipments/${s ? `?status=${s}` : ""}`;

  return (
    <>
      <PageHeader title="Shipments" description="Post updates here. Customers see them on the tracking page.">
        <Button asChild><Link href="/admin/shipments/new/">New shipment</Link></Button>
      </PageHeader>
      <StatusTabs
        items={[
          { label: "All", count: groups.reduce((n, g) => n + g._count._all, 0), href: href(), active: !status && !stale },
          { label: `No update in ${STALE_DAYS} days`, count: staleCount, href: "/admin/shipments/?stale=1", active: Boolean(stale) },
          ...STATUSES.filter((s) => count(s) > 0 || s === status).map((s) => ({ label: STATUS_NAME[s], count: count(s), href: href(s), active: status === s && !stale })),
        ]}
      />
      <TableCard
        toolbar={
          <form method="get" action="/admin/shipments/" className="flex flex-1 flex-wrap items-center gap-2">
            <Input name="q" defaultValue={q} placeholder="Tracking number, name, email or vehicle" aria-label="Search shipments" className="w-72" />
            {status && <input type="hidden" name="status" value={status} />}
            {stale && <input type="hidden" name="stale" value="1" />}
            <Button type="submit">Search</Button>
            {q && <Button asChild variant="ghost"><Link href={href(status)}>Clear</Link></Button>}
          </form>
        }
        footer={<Pager base="/admin/shipments/" params={{ status, stale, q }} page={page} pageSize={PAGE_SIZE} total={total} />}
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tracking</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Last update</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((s) => {
              const { stops } = routeOf(s);
              const last = s.events[0];
              return (
                <TableRow key={s.id}>
                  <TableCell className="whitespace-nowrap">
                    <Link className="font-medium underline-offset-4 hover:underline" href={`/admin/shipments/${s.id}/`}>{s.number}</Link>
                    <p className="max-w-56 truncate text-xs text-muted-foreground">{s.description}</p>
                  </TableCell>
                  <TableCell>{s.customerName}<p className="text-xs text-muted-foreground">{s.customerEmail}</p></TableCell>
                  <TableCell className="text-muted-foreground">
                    {stops[0].place} → {stops[stops.length - 1].place}
                    {s.eta && <p className="text-xs">due {day.format(s.eta)}</p>}
                  </TableCell>
                  <TableCell>{last?.place}<p className="text-xs text-muted-foreground">{last && fmt.format(last.occurredAt)}</p></TableCell>
                  <TableCell className="whitespace-nowrap"><Badge variant={TONE[s.status]}>{STATUS_NAME[s.status]}</Badge></TableCell>
                </TableRow>
              );
            })}
            {rows.length === 0 && <EmptyRow cols={5}>No shipments here. Create one from a paid order, or with New shipment.</EmptyRow>}
          </TableBody>
        </Table>
      </TableCard>
    </>
  );
}
