"use client";

import Link from "next/link";
import { arc } from "d3-shape";
import { scaleLinear } from "d3-scale";
import { Panel } from "./panel";

const angle = scaleLinear().domain([0, 100]).range([(-2 * Math.PI) / 3, (2 * Math.PI) / 3]);
const ring = arc<[number, number]>().innerRadius(72).outerRadius(86).cornerRadius(3).startAngle((d) => angle(d[0])).endAngle((d) => angle(d[1]));
const TICKS = Array.from({ length: 11 }, (_, i) => i * 10);

/** The logo's speedometer, reading something real: the share of this period's leads someone has followed up. */
export function ResponseGauge({ followed, total }: { followed: number; total: number }) {
  const pct = total ? Math.round((followed / total) * 100) : 0;
  return (
    <Panel title="Lead follow-up" hint="Leads moved past New in this period">
      <div className="relative mx-auto max-w-64">
        <svg viewBox="-100 -100 200 160" role="img" aria-label={total ? `${pct}% of leads followed up` : "No leads in this period"} className="block w-full">
          <path d={ring([0, 100]) ?? ""} className="fill-muted" />
          {pct > 0 && <path d={ring([0, pct]) ?? ""} className="fill-primary" />}
          {TICKS.map((t) => (
            <line key={t} x1={0} y1={-62} x2={0} y2={t % 50 === 0 ? -52 : -57} className="stroke-admin-chrome" strokeWidth={2} transform={`rotate(${(angle(t) * 180) / Math.PI})`} />
          ))}
          <g className="transition-transform duration-700" style={{ transform: `rotate(${(angle(pct) * 180) / Math.PI}deg)` }}>
            <path d="M -3.5 4 L 0 -66 L 3.5 4 Z" className="fill-admin-bar" />
          </g>
          <circle r={8} className="fill-admin-bar stroke-admin-chrome" strokeWidth={3} />
          <text y={44} textAnchor="middle" className="headline fill-foreground text-[30px]">{total ? `${pct}%` : "—"}</text>
        </svg>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        {total ? `${followed} of ${total} followed up.` : "No leads in this period."}{" "}
        <Link href="/admin/leads/?status=NEW" className="font-medium text-primary underline-offset-4 hover:underline">Open new leads</Link>
      </p>
    </Panel>
  );
}
