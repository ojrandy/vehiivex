"use client";

import { useMemo } from "react";
import type { ChartData, ChartOptions } from "chart.js";
import { nice } from "@/lib/dashboard-math";
import { cn } from "@/lib/utils";
import { ChartCanvas, SERIES, tooltipStyle } from "./chart-canvas";
import { Empty, Panel } from "./panel";

// A type keeps its colour whatever is filtered or how it ranks.
export const LEAD_TYPES = ["CONTACT", "QUOTE", "FINANCE", "APPOINTMENT", "REGISTRATION"] as const;

/** Where leads come from. Pick a slice or a legend row to filter the dashboard by that type. */
export function LeadDonut({ counts, selected, onSelect }: { counts: number[]; selected?: string; onSelect: (type?: string) => void }) {
  const total = counts.reduce((a, b) => a + b, 0);
  const toggle = (t: string) => onSelect(selected === t ? undefined : t);

  const data: ChartData<"doughnut"> = useMemo(
    () => ({
      labels: LEAD_TYPES.map(nice),
      datasets: [{ data: counts, backgroundColor: LEAD_TYPES.map((t, i) => (selected && selected !== t ? `${SERIES[i]}33` : SERIES[i])), borderColor: "#fff", borderWidth: 2, hoverOffset: 8 }],
    }),
    [counts, selected],
  );
  const options: ChartOptions<"doughnut"> = useMemo(
    () => ({
      cutout: "72%",
      layout: { padding: 6 },
      onClick: (_, hit) => {
        const t = LEAD_TYPES[hit[0]?.index ?? -1];
        if (t) onSelect(selected === t ? undefined : t);
      },
      plugins: { tooltip: tooltipStyle },
    }),
    [selected, onSelect],
  );

  return (
    <Panel title="Leads by type" hint="Click to filter" table={{ head: ["Type", "Leads"], rows: LEAD_TYPES.map((t, i) => [nice(t), counts[i]]) }}>
      {total === 0 ? (
        <Empty>No leads in this period.</Empty>
      ) : (
        <>
          <div className="relative">
            <ChartCanvas type="doughnut" data={data} options={options} label="Leads by type" className="h-44" />
            <p aria-hidden className="pointer-events-none absolute inset-0 grid place-content-center text-center">
              <span className="headline text-3xl leading-none tabular-nums">{total}</span>
              <span className="text-[11px] text-muted-foreground">leads</span>
            </p>
          </div>
          <ul className="mt-3 space-y-0.5">
            {LEAD_TYPES.map((t, i) => (
              <li key={t}>
                <button type="button" onClick={() => toggle(t)} aria-pressed={selected === t} className={cn("admin-row", selected === t && "bg-muted font-semibold")}>
                  <span aria-hidden className="size-2.5 rounded-sm" style={{ background: SERIES[i] }} />
                  <span className="mr-auto">{nice(t)}</span>
                  <span className="tabular-nums">{counts[i]}</span>
                  <span className="w-10 text-right text-muted-foreground tabular-nums">{Math.round((counts[i] / total) * 100)}%</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Panel>
  );
}
