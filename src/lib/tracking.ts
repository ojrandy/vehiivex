/** Delivery tracking rules (docs/11). Pure and client-safe: no database, no network. */
import type { ShipmentMode, ShipmentStatus } from "@/generated/prisma/client";

export const STATUS_NAME: Record<ShipmentStatus, string> = {
  BOOKED: "Booked",
  COLLECTED: "Collected",
  AT_PORT: "At port",
  IN_TRANSIT: "In transit",
  ARRIVED: "Arrived",
  CUSTOMS: "Customs clearance",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  ON_HOLD: "On hold",
  DELAYED: "Delayed",
  CANCELLED: "Cancelled",
};

export const STATUSES = Object.keys(STATUS_NAME) as ShipmentStatus[];
export const FINAL: ShipmentStatus[] = ["DELIVERED", "CANCELLED"];
/** These happen at whatever stage the shipment had reached, so they have no stage of their own. */
export const EXCEPTIONS: ShipmentStatus[] = ["ON_HOLD", "DELAYED", "CANCELLED"];
/** The vehicle is on the move, so its position between updates may be estimated. */
const MOVING: ShipmentStatus[] = ["COLLECTED", "IN_TRANSIT", "OUT_FOR_DELIVERY"];

const STAGES: ShipmentStatus[] = ["BOOKED", "COLLECTED", "AT_PORT", "IN_TRANSIT", "ARRIVED", "CUSTOMS", "OUT_FOR_DELIVERY", "DELIVERED"];
const INTERNATIONAL_ONLY: ShipmentStatus[] = ["AT_PORT", "ARRIVED", "CUSTOMS"];

/* ---------- tracking numbers ---------- */
export const NUMBER_PREFIX = "VX";
/** No 0/O or 1/I, so a number read over the phone cannot be misheard. */
export const NUMBER_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const NUMBER_PATTERN = new RegExp(`^${NUMBER_PREFIX}[${NUMBER_ALPHABET}]{6}$`);

/** "vx 7k2-m9p" -> "VX7K2M9P"; null when it cannot be a tracking number. */
export function parseNumber(input: string): string | null {
  const clean = input.toUpperCase().replace(/[\s\p{Pd}]+/gu, "");
  return NUMBER_PATTERN.test(clean) ? clean : null;
}

/* ---------- route ---------- */
export type LatLng = [number, number];
export type StopRole = "origin" | "portOut" | "portIn" | "destination";
export type Stop = { role: StopRole; place: string; lat: number; lng: number };
/** `legs[i]` is the drawn path from `stops[i]` to `stops[i + 1]`. */
export type Route = { stops: Stop[]; legs: LatLng[][] };

export const isInternational = (route: Route, mode: ShipmentMode) => route.stops.length > 2 || mode !== "ROAD";

/** With ports, the drive to and from them is by road; the middle leg is the sea or air one. */
export const legMode = (route: Route, leg: number, mode: ShipmentMode): ShipmentMode => (route.stops.length === 4 && leg !== 1 ? "ROAD" : mode);

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

export function distanceKm(a: LatLng, b: LatLng): number {
  const h = Math.sin(rad(b[0] - a[0]) / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(rad(b[1] - a[1]) / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Shortest path over the globe. Longitudes stay continuous, so a line across the date line does not jump. */
export function greatCircle(a: LatLng, b: LatLng, steps = 64): LatLng[] {
  const d = distanceKm(a, b) / 6371;
  if (d < 0.001) return [a, b];
  const [p1, l1, p2, l2] = [rad(a[0]), rad(a[1]), rad(b[0]), rad(b[1])];
  const out: LatLng[] = [];
  let previous = a[1];
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const s = Math.sin((1 - f) * d) / Math.sin(d);
    const t = Math.sin(f * d) / Math.sin(d);
    const x = s * Math.cos(p1) * Math.cos(l1) + t * Math.cos(p2) * Math.cos(l2);
    const y = s * Math.cos(p1) * Math.sin(l1) + t * Math.cos(p2) * Math.sin(l2);
    const z = s * Math.sin(p1) + t * Math.sin(p2);
    let lng = deg(Math.atan2(y, x));
    while (lng - previous > 180) lng -= 360;
    while (lng - previous < -180) lng += 360;
    previous = lng;
    out.push([deg(Math.atan2(z, Math.hypot(x, y))), lng]);
  }
  return out;
}

/* ---------- position ---------- */
export type TrackEvent = { status: ShipmentStatus; lat: number | null; lng: number | null; occurredAt: Date };
export type Position = { lat: number; lng: number; estimated: boolean; /** 0 to 100 along the route */ percent: number; /** which leg it is on */ leg: number };

/** Every vertex of the route with the distance travelled to reach it, long segments cut up so projecting a point is accurate. */
function measure(route: Route) {
  const points: { at: LatLng; km: number; leg: number }[] = [];
  let km = 0;
  route.legs.forEach((path, leg) => {
    path.forEach((to, i) => {
      if (i === 0) {
        points.push({ at: to, km, leg });
        return;
      }
      const from = path[i - 1];
      const length = distanceKm(from, to);
      const cuts = Math.max(1, Math.ceil(length / 2));
      for (let c = 1; c <= Math.min(cuts, 2000); c++) {
        const f = c / Math.min(cuts, 2000);
        points.push({ at: [from[0] + (to[0] - from[0]) * f, from[1] + (to[1] - from[1]) * f], km: km + length * f, leg });
      }
      km += length;
    });
  });
  return { points, total: km };
}

/**
 * Where to draw the vehicle. The last place staff confirmed is the anchor. While it is moving and has an
 * arrival date, the marker advances along the route by elapsed time and is flagged `estimated`. It never
 * passes the end of the current leg: nothing sails until someone confirms it reached the port.
 * `events` must be oldest first.
 */
export function position(route: Route, status: ShipmentStatus, events: TrackEvent[], eta: Date | null, now: number): Position {
  const { points, total } = measure(route);
  const end = points[points.length - 1];
  if (status === "DELIVERED") return { lat: end.at[0], lng: end.at[1], estimated: false, percent: 100, leg: end.leg };

  const known = [...events].reverse().find((e) => e.lat != null && e.lng != null);
  if (!known) return { lat: points[0].at[0], lng: points[0].at[1], estimated: false, percent: 0, leg: 0 };
  const here: LatLng = [known.lat!, known.lng!];
  let anchor = points[0];
  let best = Infinity;
  for (const p of points) {
    // The route may use longitudes past 180; compare the same side of the globe.
    const gap = distanceKm(here, [p.at[0], ((((p.at[1] + 180) % 360) + 360) % 360) - 180]);
    // On a tie (a port ends one leg and starts the next) take the later point.
    if (gap <= best + 0.5) {
      best = Math.min(best, gap);
      anchor = p;
    }
  }
  const percent = (km: number) => (total ? Math.round((km / total) * 100) : 0);
  const confirmed = { lat: here[0], lng: here[1], estimated: false, percent: percent(anchor.km), leg: anchor.leg };

  const since = known.occurredAt.getTime();
  if (!MOVING.includes(status) || !eta || eta.getTime() <= since || now <= since) return confirmed;
  const legEnd = [...points].reverse().find((p) => p.leg === anchor.leg)!.km;
  const planned = anchor.km + (total - anchor.km) * Math.min(1, (now - since) / (eta.getTime() - since));
  const km = Math.min(planned, anchor.km + (legEnd - anchor.km) * 0.94);
  if (km - anchor.km < 0.5) return confirmed;
  const at = points.find((p) => p.km >= km)!.at;
  return { lat: at[0], lng: at[1], estimated: true, percent: percent(km), leg: anchor.leg };
}

/* ---------- timeline ---------- */
export type Stage = { status: ShipmentStatus; state: "done" | "current" | "upcoming" };

/** The stages in order for this kind of delivery. `events` oldest first. */
export function stages(events: { status: ShipmentStatus }[], international: boolean): Stage[] {
  const reached = [...events].reverse().find((e) => !EXCEPTIONS.includes(e.status))?.status ?? "BOOKED";
  const list = STAGES.filter((s) => international || !INTERNATIONAL_ONLY.includes(s) || events.some((e) => e.status === s));
  const at = STAGES.indexOf(reached);
  return list.map((status) => {
    const i = STAGES.indexOf(status);
    return { status, state: i < at || (status === reached && status === "DELIVERED") ? "done" : i === at ? "current" : "upcoming" };
  });
}

/** "John Doe" -> "J*** D**": enough for the buyer to recognise, not enough to identify them. */
export const maskName = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((p) => p[0] + "*".repeat(Math.min(Math.max(p.length - 1, 1), 5)))
    .join(" ");
