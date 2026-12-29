"use client";

import { max } from "d3-array";
import { scaleLinear } from "d3-scale";
import { area, curveMonotoneX, line } from "d3-shape";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

function Spark({ values }: { values: number[] }) {
  const x = scaleLinear().domain([0, Math.max(values.length - 1, 1)]).range([1, 119]);
  const y = scaleLinear().domain([0, max(values) || 1]).range([30, 3]);
  const d = line<number>().x((_, i) => x(i)).y((v) => y(v)).curve(curveMonotoneX)(values) ?? "";
  const fill = area<number>().x((_, i) => x(i)).y0(32).y1((v) => y(v)).curve(curveMonotoneX)(values) ?? "";
  return (
    <svg viewBox="0 0 120 32" preserveAspectRatio="none" aria-hidden className="h-8 w-full">
      <path d={fill} className="fill-primary/10" />
      <path d={d} fill="none" className="stroke-primary" strokeWidth={2} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Headline number with its change on the period before. Pressing it sends the metric to the main chart. */
export function KpiTile({ label, value, delta, note, spark, icon: Icon, active, onSelect }: { label: string; value: string; delta: number | null; note: string; spark: number[]; icon: LucideIcon; active: boolean; onSelect: () => void }) {
  const up = (delta ?? 0) >= 0;
  return (
    <button type="button" onClick={onSelect} aria-pressed={active} className={cn("admin-panel admin-kpi group p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring", active && "admin-kpi-on")}>
      <span className="flex items-center justify-between gap-2">
        <span className="truncate text-[13px] font-medium text-muted-foreground">{label}</span>
        <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg transition-colors", active ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary")}><Icon className="size-4" aria-hidden /></span>
      </span>
      <span className="headline mt-2 block truncate text-[28px] leading-8 tabular-nums">{value}</span>
      <span className="mt-1.5 flex items-center gap-1.5 text-xs">
        {delta !== null && (
          <span className={cn("inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold", up ? "bg-success/12 text-success" : "bg-destructive/10 text-destructive")}>
            {up ? <ArrowUpRight className="size-3" aria-hidden /> : <ArrowDownRight className="size-3" aria-hidden />}
            {up ? "+" : "−"}{Math.abs(delta)}%
          </span>
        )}
        <span className="truncate text-muted-foreground">{note}</span>
      </span>
      <span className="mt-2 block"><Spark values={spark} /></span>
    </button>
  );
}
