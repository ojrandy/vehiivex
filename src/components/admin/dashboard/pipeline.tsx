"use client";

import { max } from "d3-array";
import { scaleLinear } from "d3-scale";
import { STATUS_LABEL } from "@/lib/order-shared";
import { usd, type OrderRow } from "@/lib/dashboard-math";
import { cn } from "@/lib/utils";
import { Panel } from "./panel";

const STAGES = Object.keys(STATUS_LABEL) as (keyof typeof STATUS_LABEL)[];

/** Orders by the stage they are in now. Pick a stage to filter the dashboard. */
export function Pipeline({ orders, selected, onSelect, className }: { orders: OrderRow[]; selected?: string; onSelect: (status?: string) => void; className?: string }) {
  const rows = STAGES.map((status) => {
    const here = orders.filter((o) => o.status === status);
    return { status, label: STATUS_LABEL[status], count: here.length, value: here.reduce((a, o) => a + o.total, 0) };
  });
  const w = scaleLinear().domain([0, max(rows, (r) => r.count) || 1]).range([0, 100]);

  return (
    <Panel className={className} title="Order pipeline" hint="Orders from this period, by stage" table={{ head: ["Stage", "Orders", "Value"], rows: rows.map((r) => [r.label, r.count, usd(r.value)]) }}>
      <ul className="space-y-1">
        {rows.map((r) => (
          <li key={r.status}>
            <button type="button" onClick={() => onSelect(selected === r.status ? undefined : r.status)} aria-pressed={selected === r.status} title={`${r.label}: ${r.count} orders, ${usd(r.value)}`} className={cn("admin-row", selected === r.status && "bg-muted font-semibold", selected && selected !== r.status && "opacity-50")}>
              <span className="w-36 shrink-0 truncate text-left">{r.label}</span>
              <span className="h-4 min-w-0 flex-1 rounded-sm bg-muted">
                <span className={cn("block h-full rounded-r transition-[width] duration-500", r.status === "CANCELLED" ? "bg-admin-chrome" : "bg-primary")} style={{ width: `${w(r.count)}%` }} />
              </span>
              <span className="w-7 text-right tabular-nums">{r.count}</span>
              <span className="hidden w-20 text-right text-muted-foreground tabular-nums sm:block">{usd(r.value)}</span>
            </button>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
