"use client";

import { useMemo, useState } from "react";
import type { ChartData, ChartOptions, ScriptableContext } from "chart.js";
import { buckets, daily, grainFor, METRICS, previousRange, sum, usd, usdShort, type LeadRow, type Metric, type OrderRow, type Range } from "@/lib/dashboard-math";
import { cn } from "@/lib/utils";
import { ChartCanvas, INK, SERIES, tooltipStyle } from "./chart-canvas";
import { Panel } from "./panel";

/** The main line: one metric over the period, against the period before. Clicking a week or month zooms into it. */
export function TrendChart({ today, metric, onMetric, orders, leads, range, onZoom, className }: {
  today: string;
  metric: Metric;
  onMetric: (m: Metric) => void;
  orders: OrderRow[];
  leads: LeadRow[];
  range: Range;
  onZoom: (r: Range) => void;
  className?: string;
}) {
  const [compare, setCompare] = useState(true);
  const money = METRICS[metric].money;
  const grain = grainFor(range[1] - range[0] + 1);

  const { marks, now, before } = useMemo(() => {
    const marks = buckets(today, range, grain);
    const prev = previousRange(range);
    const a = daily(metric, orders, leads, range);
    const b = daily(metric, orders, leads, prev);
    const roll = (values: number[]) => marks.map((m) => sum(values.slice(m.from - range[0], m.to - range[0] + 1)));
    return { marks, now: roll(a), before: roll(b) };
  }, [today, metric, orders, leads, range, grain]);

  const data: ChartData<"line"> = useMemo(
    () => ({
      labels: marks.map((m) => m.label),
      datasets: [
        {
          label: "This period",
          data: now,
          borderColor: SERIES[0],
          borderWidth: 2.5,
          fill: true,
          backgroundColor: (ctx: ScriptableContext<"line">) => {
            const area = ctx.chart.chartArea;
            if (!area) return "transparent";
            const g = ctx.chart.ctx.createLinearGradient(0, area.top, 0, area.bottom);
            g.addColorStop(0, "rgba(210,10,17,0.22)");
            g.addColorStop(1, "rgba(210,10,17,0)");
            return g;
          },
          cubicInterpolationMode: "monotone",
          pointRadius: marks.length === 1 ? 4 : 0,
          pointHoverRadius: 6,
          pointBackgroundColor: SERIES[0],
          pointHoverBorderColor: "#fff",
          pointHoverBorderWidth: 2,
        },
        { label: "Period before", data: before, hidden: !compare, borderColor: "#9a9ea6", borderDash: [5, 4], borderWidth: 1.5, cubicInterpolationMode: "monotone", pointRadius: 0, pointHoverRadius: 4, pointBackgroundColor: "#9a9ea6" },
      ],
    }),
    [marks, now, before, compare],
  );

  const options: ChartOptions<"line"> = useMemo(
    () => ({
      interaction: { mode: "index", intersect: false },
      onClick: (_, hit) => {
        const m = marks[hit[0]?.index ?? -1];
        if (m && m.to > m.from) onZoom([m.from, m.to]);
      },
      plugins: { tooltip: { ...tooltipStyle, callbacks: { label: (c) => ` ${c.dataset.label}: ${money ? usd(c.parsed.y ?? 0) : c.parsed.y}` } } },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: INK.text, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 } },
        y: { beginAtZero: true, grid: { color: INK.grid }, border: { display: false }, ticks: { color: INK.text, precision: 0, maxTicksLimit: 5, callback: (v) => (money ? usdShort(Number(v)) : v) } },
      },
    }),
    [marks, money, onZoom],
  );

  return (
    <Panel
      className={className}
      title={`${METRICS[metric].label} over time`}
      hint={`By ${grain}${grain === "day" ? "" : " · click a point to zoom in"}`}
      table={{ head: ["Period", METRICS[metric].label, "Before"], rows: marks.map((m, i) => [m.label, money ? usd(now[i]) : now[i], money ? usd(before[i]) : before[i]]) }}
      actions={
        <div role="group" aria-label="Metric" className="admin-segment">
          {(Object.keys(METRICS) as Metric[]).map((m) => (
            <button key={m} type="button" aria-pressed={m === metric} onClick={() => onMetric(m)}>{METRICS[m].label.replace(" value", "")}</button>
          ))}
        </div>
      }
    >
      <ChartCanvas type="line" data={data} options={options} label={`${METRICS[metric].label} by ${grain}`} className="h-72" />
      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span aria-hidden className="h-0.5 w-4 bg-primary" /> This period</span>
        <button type="button" aria-pressed={compare} onClick={() => setCompare((v) => !v)} className={cn("flex items-center gap-1.5 rounded outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring", !compare && "line-through opacity-60")}>
          <span aria-hidden className="w-4 border-t-2 border-dashed border-admin-chrome" /> Period before
        </button>
      </div>
    </Panel>
  );
}
