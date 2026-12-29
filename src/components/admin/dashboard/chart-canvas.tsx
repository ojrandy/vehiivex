"use client";

import { useEffect, useRef } from "react";
import {
  ArcElement, BarController, BarElement, CategoryScale, Chart, DoughnutController, Filler, LinearScale, LineController, LineElement, PointElement, Tooltip,
  type ChartData, type ChartOptions, type ChartType, type Plugin,
} from "chart.js";
import { cn } from "@/lib/utils";

Chart.register(ArcElement, BarController, BarElement, CategoryScale, DoughnutController, Filler, LinearScale, LineController, LineElement, PointElement, Tooltip);

/** A vertical rule under the pointer, on line charts. */
const crosshair: Plugin = {
  id: "crosshair",
  afterDatasetsDraw(chart) {
    if ((chart.config as { type?: string }).type !== "line") return;
    const active = chart.tooltip?.getActiveElements()[0];
    if (!active) return;
    const { ctx, chartArea } = chart;
    ctx.save();
    ctx.strokeStyle = "rgba(16,17,19,0.25)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(active.element.x, chartArea.top);
    ctx.lineTo(active.element.x, chartArea.bottom);
    ctx.stroke();
    ctx.restore();
  },
};

export const INK = { text: "#5b5e66", grid: "#ececef", bar: "#101113" };
export const SERIES = ["#d20a11", "#2a78d6", "#b87700", "#0f8a6a", "#6b52c8"]; // mirrors --admin-chart-1…5 (canvas cannot read CSS variables)

export const tooltipStyle = { backgroundColor: INK.bar, padding: 10, cornerRadius: 6, boxPadding: 4, usePointStyle: true, titleFont: { weight: 600 as const } };

/** Chart.js on a canvas. The chart is created once and updated in place, so filters animate instead of redrawing. */
export function ChartCanvas<T extends ChartType>({ type, data, options, label, className }: { type: T; data: ChartData<T>; options: ChartOptions<T>; label: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const chart = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const opts = { responsive: true, maintainAspectRatio: false, ...options, ...(still && { animation: false }) };
    if (chart.current) {
      chart.current.data = data as ChartData;
      chart.current.options = opts as ChartOptions;
      chart.current.update();
    } else {
      chart.current = new Chart(canvas.current, { type, data: data as ChartData, options: opts as ChartOptions, plugins: [crosshair] });
    }
  }, [type, data, options]);

  useEffect(
    () => () => {
      chart.current?.destroy();
      chart.current = null;
    },
    [],
  );

  return (
    <div className={cn("relative h-64", className)}>
      <canvas ref={canvas} role="img" aria-label={label} />
    </div>
  );
}
