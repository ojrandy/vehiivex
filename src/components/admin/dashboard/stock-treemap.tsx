"use client";

import Link from "next/link";
import { useState } from "react";
import { group, max, sum } from "d3-array";
import { hierarchy, treemap, treemapSquarify, type HierarchyRectangularNode } from "d3-hierarchy";
import { scaleSqrt } from "d3-scale";
import { ChevronRight } from "lucide-react";
import { usd, type CategoryStock } from "@/lib/dashboard-math";
import { Empty, Panel } from "./panel";
import { useWidth } from "./use-width";

const HEIGHT = 288;
type Node = { key: string; name: string; count: number; value: number; children?: Node[] };

/** Live inventory: area = number of listings. Open a group to see its categories; open a category to edit its products. */
export function StockTreemap({ stock, className }: { stock: CategoryStock[]; className?: string }) {
  const [host, width] = useWidth<HTMLDivElement>();
  const [open, setOpen] = useState<string>();

  const groups: Node[] = [...group(stock, (c) => c.group)].map(([name, cats]) => ({
    key: name,
    name,
    count: sum(cats, (c) => c.count),
    value: sum(cats, (c) => c.value),
    children: cats.map((c) => ({ key: c.id, name: c.name, count: c.count, value: c.value })),
  }));
  const shown = (open ? groups.find((g) => g.key === open)?.children : groups) ?? [];

  const root = hierarchy<Node>({ key: "", name: "", count: 0, value: 0, children: shown.map((n) => ({ ...n, children: undefined })) })
    .sum((n) => n.count)
    .sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
  const tiles = (treemap<Node>().tile(treemapSquarify).size([Math.max(width, 1), HEIGHT]).paddingInner(3)(root).children ?? []) as HierarchyRectangularNode<Node>[];
  const shade = scaleSqrt().domain([0, max(shown, (n) => n.count) || 1]).range([35, 100]);

  return (
    <Panel
      className={className}
      title="Inventory map"
      hint={open ? "Click a category to manage its products" : "Live listings by group. Click to drill in."}
      table={{ head: ["Name", "Listings", "Listed value"], rows: shown.map((n) => [n.name, n.count, usd(n.value)]) }}
      actions={
        <nav aria-label="Inventory level" className="flex items-center gap-1 text-xs">
          <button type="button" disabled={!open} onClick={() => setOpen(undefined)} className="rounded font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring disabled:text-muted-foreground disabled:no-underline">All</button>
          {open && <><ChevronRight className="size-3" aria-hidden /><span>{open}</span></>}
        </nav>
      }
    >
      {stock.length === 0 ? (
        <Empty>No live products yet.</Empty>
      ) : (
        <div ref={host} className="relative w-full" style={{ height: HEIGHT }}>
          {width > 0 &&
            tiles.map((t) => {
              const n = t.data;
              const w = t.x1 - t.x0;
              const h = t.y1 - t.y0;
              const strength = Math.round(shade(n.count));
              const label = `${n.name}: ${n.count} listings, ${usd(n.value)}`;
              const style = { left: t.x0, top: t.y0, width: w, height: h, background: `color-mix(in srgb, var(--admin-chart-1) ${strength}%, white)` };
              const cls = `absolute overflow-hidden rounded-md p-2 text-left outline-none transition-[filter] hover:brightness-90 focus-visible:ring-2 focus-visible:ring-admin-bar ${strength > 60 ? "text-white" : "text-foreground"}`;
              const body = w > 64 && h > 40 && (
                <>
                  <span className="block truncate text-xs font-semibold">{n.name}</span>
                  <span className="headline block text-lg leading-6 tabular-nums">{n.count}</span>
                  {h > 76 && <span className="block truncate text-[11px] opacity-85">{usd(n.value)}</span>}
                </>
              );
              return open ? (
                <Link key={n.key} href={`/admin/products/?category=${n.key}`} title={label} aria-label={label} className={cls} style={style}>{body}</Link>
              ) : (
                <button key={n.key} type="button" onClick={() => setOpen(n.key)} title={label} aria-label={label} className={cls} style={style}>{body}</button>
              );
            })}
        </div>
      )}
    </Panel>
  );
}
