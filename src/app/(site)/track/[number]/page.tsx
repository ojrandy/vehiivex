import type { Metadata } from "next";
import { Check } from "lucide-react";
import { connection } from "next/server";
import { Suspense } from "react";
import { AutoRefresh } from "@/components/track/auto-refresh";
import { JourneyMap } from "@/components/track/journey-map";
import { TrackForm } from "@/components/track/track-form";
import { SITE_EMAIL, SITE_NAME } from "@/lib/brand";
import { FINAL, isInternational, maskName, parseNumber, position, stages, STATUS_NAME } from "@/lib/tracking";
import { blocked, limited } from "@/server/rate-limit";
import { findShipment, routeOf } from "@/server/shipments";

export const metadata: Metadata = { title: `Your delivery - ${SITE_NAME}`, robots: { index: false, follow: false } };

const when = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC", timeZoneName: "short" });
const day = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const clock = () => Date.now();

function Missing({ number, message }: { number: string; message: string }) {
  return (
    <div className="mx-auto max-w-[640px] px-5 py-14 md:py-20">
      <h1 className="headline mb-3 text-[34px] leading-[1.15]">Track your delivery</h1>
      <p className="mb-8 text-label-muted">{message}</p>
      <TrackForm value={number} />
    </div>
  );
}

async function Result({ params }: { params: PageProps<"/track/[number]">["params"] }) {
  const number = parseNumber((await params).number);
  await connection();
  // Only wrong numbers count against a visitor, so the page's own refresh is never blocked.
  if (await blocked("track-miss", 10)) return <Missing number={number ?? ""} message="Too many attempts. Please wait a few minutes and try again." />;
  const shipment = number ? await findShipment(number) : null;
  if (!shipment) {
    await limited("track-miss", 10);
    return <Missing number={number ?? ""} message={`We could not find that tracking number. Check it, or email ${SITE_EMAIL}.`} />;
  }

  const route = routeOf(shipment);
  const { events, status, mode, eta } = shipment;
  const now = clock();
  const at = position(route, status, events, eta, now);
  const steps = stages(events, isInternational(route, mode));
  const last = events[events.length - 1];
  const done = FINAL.includes(status);
  const overdue = !done && eta && eta.getTime() < now;
  const origin = route.stops[0];
  const destination = route.stops[route.stops.length - 1];
  const fact = "border border-option-border/60 p-4";

  return (
    <div className="mx-auto max-w-[1218px] px-4 py-8 md:px-6 md:py-12">
      {!done && <AutoRefresh />}
      <p className="text-sm text-label-muted">Tracking number {shipment.number}</p>
      <h1 className="headline mt-1 text-[34px] leading-[1.15] md:text-[44px]">{STATUS_NAME[status]}</h1>
      <p className="mt-2 text-lg font-semibold">{shipment.description}</p>
      <p className="text-sm text-label-muted">For {maskName(shipment.customerName)}</p>

      {(status === "ON_HOLD" || status === "DELAYED" || status === "CANCELLED") && (
        <p role="alert" className="mt-5 border-l-4 border-brand-red bg-panel p-4">
          {status === "CANCELLED" ? "This delivery was cancelled." : status === "ON_HOLD" ? "Your delivery is on hold." : "Your delivery is delayed."} {last?.note} Questions? Email {SITE_EMAIL}.
        </p>
      )}

      <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className={fact}><dt className="text-xs text-label-muted">From</dt><dd className="font-bold">{origin.place}</dd></div>
        <div className={fact}><dt className="text-xs text-label-muted">To</dt><dd className="font-bold">{destination.place}</dd></div>
        <div className={fact}>
          <dt className="text-xs text-label-muted">{status === "DELIVERED" ? "Delivered" : "Expected arrival"}</dt>
          <dd className="font-bold">{status === "DELIVERED" ? day.format(last.occurredAt) : status === "CANCELLED" || !eta ? "To be confirmed" : day.format(eta)}</dd>
          {overdue && <dd className="text-xs text-brand-red">Later than planned. We will post a new date.</dd>}
        </div>
        <div className={fact}><dt className="text-xs text-label-muted">Last confirmed</dt><dd className="font-bold">{last?.place}</dd><dd className="text-xs text-label-muted">{last && when.format(last.occurredAt)}</dd></div>
      </dl>

      <div className="mt-6">
        <div className="mb-2 flex justify-between text-sm"><span className="font-bold">Journey</span><span>{at.estimated ? "about " : ""}{at.percent}%</span></div>
        <div role="progressbar" aria-label="Distance covered" aria-valuenow={at.percent} aria-valuemin={0} aria-valuemax={100} className="h-2 bg-panel">
          <div className="h-full bg-brand-red" style={{ width: `${at.percent}%` }} />
        </div>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0">
          <JourneyMap route={route} mode={mode} position={at} />
          <p className="mt-2 text-sm text-label-muted">
            {at.estimated
              ? "The marker is an estimate based on the schedule since our last update. It is not a live GPS signal."
              : status === "DELIVERED" ? "Delivered." : "The marker shows the last location our team confirmed."}
          </p>
        </div>

        <section aria-labelledby="progress-h">
          <h2 id="progress-h" className="mb-3 text-xl font-bold">Progress</h2>
          <ol>
            {steps.map((s) => (
              <li key={s.status} aria-current={s.state === "current" ? "step" : undefined} className="relative flex gap-3 pb-4 last:pb-0 [&:not(:last-child)]:before:absolute [&:not(:last-child)]:before:top-6 [&:not(:last-child)]:before:bottom-0 [&:not(:last-child)]:before:left-[11px] [&:not(:last-child)]:before:w-0.5 [&:not(:last-child)]:before:bg-option-border/60">
                <span className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${s.state === "upcoming" ? "border-option-border bg-paper" : "border-brand-red bg-brand-red text-paper"}`}>
                  {s.state === "done" && <Check aria-hidden className="size-3.5" />}
                  {s.state === "current" && <span aria-hidden className="size-2 rounded-full bg-paper" />}
                </span>
                <span className={s.state === "upcoming" ? "text-label-muted" : "font-bold"}>
                  {STATUS_NAME[s.status]}
                  <span className="sr-only">{s.state === "done" ? " (done)" : s.state === "current" ? " (current)" : " (to come)"}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section aria-labelledby="updates-h" className="mt-10">
        <h2 id="updates-h" className="mb-3 text-xl font-bold">Updates</h2>
        <ol className="divide-y divide-option-border/60 border-y border-option-border/60">
          {[...events].reverse().map((e) => (
            <li key={e.id} className="grid gap-1 py-3 md:grid-cols-[14rem_1fr]">
              <p className="text-sm text-label-muted"><time dateTime={e.occurredAt.toISOString()}>{when.format(e.occurredAt)}</time></p>
              <div>
                <p className="font-bold">{STATUS_NAME[e.status]} · {e.place}</p>
                {e.note && <p className="whitespace-pre-wrap">{e.note}</p>}
              </div>
            </li>
          ))}
        </ol>
        {!done && <p className="mt-2 text-xs text-label-muted">This page refreshes by itself.</p>}
      </section>
    </div>
  );
}

export default function TrackResultPage({ params }: PageProps<"/track/[number]">) {
  return (
    <Suspense fallback={<div className="h-[600px]" />}>
      <Result params={params} />
    </Suspense>
  );
}
