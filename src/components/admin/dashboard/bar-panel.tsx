"use client";

import { useMemo } from "react";
import type { ChartData, ChartOptions } from "chart.js";
import { ChartCanvas, INK, SERIES, tooltipStyle } from "./chart-canvas";
import { Empty, Panel } from "./panel";

/** One-series Chart.js bars. `horizontal` suits long names. */
export function BarPanel({ title, hint, unit, rows, horizontal, empty, className }: { title: string; hint: string; unit: string; rows: { label: string; value: number }[]; horizontal?: boolean; empty: string; className?: string }) {
  const data: ChartData<"bar"> = useMemo(
    () => ({ labels: rows.map((r) => r.label), datasets: [{ label: unit, data: rows.map((r) => r.value), backgroundColor: SERIES[0], hoverBackgroundColor: "#8f0a10", borderRadius: 4, maxBarThickness: 28 }] }),
    [rows, unit],
  );
  const options: ChartOptions<"bar"> = useMemo(() => {
    const value = { beginAtZero: true, grid: { color: INK.grid }, border: { display: false }, ticks: { color: INK.text, precision: 0 } };
    const category = {
      grid: { display: false },
      border: { display: false },
      ticks: { color: INK.text, autoSkip: false, maxRotation: 0, callback(this: { getLabelForValue: (v: number) => string; chart: { width: number } }, v: string | number) {
        const text = this.getLabelForValue(Number(v));
        const room = this.chart.width < 440 ? 16 : 26;
        return horizontal && text.length > room ? `${text.slice(0, room - 1)}…` : text;
      } },
    };
    return {
      indexAxis: horizontal ? "y" : "x",
      interaction: { mode: "index", intersect: false, axis: horizontal ? "y" : "x" },
      plugins: { tooltip: tooltipStyle },
      scales: horizontal ? { x: value, y: category } : { x: category, y: value },
    };
  }, [horizontal]);

  return (
    <Panel className={className} title={title} hint={hint} table={{ head: ["Name", unit], rows: rows.map((r) => [r.label, r.value]) }}>
      {rows.some((r) => r.value > 0) ? <ChartCanvas type="bar" data={data} options={options} label={title} /> : <Empty>{empty}</Empty>}
    </Panel>
  );
}
