"use client";

import { Fragment, useState } from "react";
import { max } from "d3-array";
import { scaleSqrt } from "d3-scale";
import type { Filters } from "@/lib/dashboard-math";
import { cn } from "@/lib/utils";
import { Panel } from "./panel";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SLOTS = Array.from({ length: 12 }, (_, i) => i * 2);
const clock = (h: number) => `${h % 12 || 12}${h < 12 ? "a" : "p"}`;

/** When customers act: orders and leads by weekday and two-hour slot, Eastern time. */
export function Heatmap({ events, selected, onSelect, className }: { events: { weekday: number; hour: number }[]; selected: Filters["slot"]; onSelect: (slot: Filters["slot"]) => void; className?: string }) {
  const [hover, setHover] = useState<{ weekday: number; hour: number }>();
  const grid = DAYS.map(() => SLOTS.map(() => 0));
  for (const e of events) if (e.weekday >= 0) grid[e.weekday][Math.floor(e.hour / 2)]++;
  const peak = max(grid.flat()) || 0;
  // One hue, light to dark. Square root keeps quiet slots visible next to the busiest one.
  const alpha = scaleSqrt().domain([0, peak || 1]).range([0.12, 1]);
  const read = hover ?? selected;
  const say = (c: { weekday: number; hour: number }) => `${DAYS[c.weekday]} ${clock(c.hour * 2)}–${clock((c.hour * 2 + 2) % 24)}: ${grid[c.weekday][c.hour]} ${grid[c.weekday][c.hour] === 1 ? "action" : "actions"}`;

  return (
    <Panel
      className={className}
      title="Busiest hours"
      hint="Orders and leads, Eastern time"
      table={{ head: ["Day", ...SLOTS.map((h) => clock(h))], rows: DAYS.map((d, i) => [d, ...grid[i]]) }}
    >
      <div className="grid grid-cols-[2rem_repeat(12,minmax(0,1fr))] gap-0.5" onMouseLeave={() => setHover(undefined)}>
        {DAYS.map((day, d) => (
          <Fragment key={day}>
            <span className="self-center text-[11px] text-muted-foreground">{day}</span>
            {grid[d].map((n, s) => {
              const on = selected?.weekday === d && selected.hour === s;
              return (
                <button
                  key={s}
                  type="button"
                  aria-label={say({ weekday: d, hour: s })}
                  aria-pressed={on}
                  onClick={() => onSelect(on ? undefined : { weekday: d, hour: s })}
                  onMouseEnter={() => setHover({ weekday: d, hour: s })}
                  onFocus={() => setHover({ weekday: d, hour: s })}
                  className={cn("h-6 rounded-[3px] outline-none hover:ring-2 hover:ring-admin-bar focus-visible:ring-2 focus-visible:ring-admin-bar", on && "ring-2 ring-admin-bar")}
                  style={{ background: n ? `color-mix(in srgb, var(--admin-chart-1) ${Math.round(alpha(n) * 100)}%, white)` : "var(--muted)" }}
                />
              );
            })}
          </Fragment>
        ))}
        <span />
        {SLOTS.map((h, i) => <span key={h} className="text-center text-[10px] text-muted-foreground">{i % 2 === 0 ? clock(h) : ""}</span>)}
      </div>
      <p aria-live="polite" className="mt-3 min-h-4 text-xs text-muted-foreground">{read ? say(read) : peak ? `Busiest slot: ${peak} ${peak === 1 ? "action" : "actions"}. Click a square to filter.` : "Nothing in this period yet."}</p>
    </Panel>
  );
}
