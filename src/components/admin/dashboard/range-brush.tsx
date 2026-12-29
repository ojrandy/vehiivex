"use client";

import { useEffect, useMemo, useRef } from "react";
import { max } from "d3-array";
import { brushX, type BrushBehavior, type D3BrushEvent } from "d3-brush";
import { scaleLinear } from "d3-scale";
import { select } from "d3-selection";
import { area, curveMonotoneX } from "d3-shape";
import { dayText, HISTORY_DAYS, VIEW_DAYS, type Range } from "@/lib/dashboard-math";
import { useWidth } from "./use-width";

const HEIGHT = 56;
const FIRST = HISTORY_DAYS - VIEW_DAYS;

/**
 * A year of activity with a draggable window over it (d3-brush). Drag the window or its edges to set the period
 * every panel reads. The preset buttons beside it do the same from the keyboard.
 */
export function RangeBrush({ today, values, range, onChange }: { today: string; values: number[]; range: Range; onChange: (r: Range) => void }) {
  const [host, width] = useWidth<HTMLDivElement>();
  const layer = useRef<SVGGElement>(null);
  const brush = useRef<BrushBehavior<unknown> | null>(null);
  const x = useMemo(() => scaleLinear().domain([FIRST, HISTORY_DAYS]).range([0, Math.max(width, 1)]), [width]);

  const path = useMemo(() => {
    // Weekly sums read better than 365 spikes at this height.
    const weeks: [number, number][] = [];
    for (let i = 0; i < values.length; i += 7) weeks.push([FIRST + i + 3, values.slice(i, i + 7).reduce((a, b) => a + b, 0)]);
    const y = scaleLinear().domain([0, max(weeks, (w) => w[1]) || 1]).range([HEIGHT - 2, 6]);
    return area<[number, number]>().x((w) => x(w[0])).y0(HEIGHT).y1((w) => y(w[1])).curve(curveMonotoneX)(weeks) ?? "";
  }, [values, x]);

  useEffect(() => {
    if (!layer.current || !width) return;
    const b = brushX()
      .extent([[0, 0], [width, HEIGHT]])
      .handleSize(10)
      .on("brush end", (event: D3BrushEvent<unknown>) => {
        if (!event.sourceEvent) return; // moved by code, not by the user
        const sel = event.selection as [number, number] | null;
        if (!sel) return;
        const from = Math.max(FIRST, Math.round(x.invert(sel[0])));
        const to = Math.min(HISTORY_DAYS - 1, Math.max(from, Math.round(x.invert(sel[1])) - 1));
        onChange([from, to]);
      });
    brush.current = b;
    select(layer.current).call(b);
  }, [width, x, onChange]);

  useEffect(() => {
    if (layer.current && brush.current && width) select(layer.current).call(brush.current.move, [x(range[0]), x(range[1] + 1)]);
  }, [range, x, width]);

  return (
    <div ref={host} className="w-full">
      <svg width={width} height={HEIGHT} role="img" aria-label={`Selected period: ${dayText(today, range[0])} to ${dayText(today, range[1])}`} className="admin-brush block">
        <path d={path} className="fill-primary/15 stroke-primary" strokeWidth={1.5} />
        <line x1={0} x2={width} y1={HEIGHT - 0.5} y2={HEIGHT - 0.5} className="stroke-border" />
        <g ref={layer} />
      </svg>
      <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
        <span>{dayText(today, FIRST)}</span>
        <span className="hidden sm:inline">Drag to choose a period</span>
        <span>Today</span>
      </div>
    </div>
  );
}
