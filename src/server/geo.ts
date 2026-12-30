import "server-only";
import { greatCircle, type LatLng, type Route, type Stop, type StopRole } from "@/lib/tracking";
import type { ShipmentMode } from "@/generated/prisma/client";

/**
 * Place lookups and road paths, run once when staff save and stored with the shipment, so customers'
 * browsers never call these free services (their usage rules allow only light use).
 */
const AGENT = { "User-Agent": "shipment-tracking/1.0", "Accept-Language": "en" };
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type Point = { place: string; lat: number; lng: number };

/** "Lagos, Nigeria" is looked up. "Apapa yard @ 6.4474, 3.3616" uses those coordinates as typed. */
export async function locate(text: string): Promise<Point | null> {
  const given = /^(.*?)\s*@\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/.exec(text.trim());
  if (given) {
    const [lat, lng] = [Number(given[2]), Number(given[3])];
    return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && given[1] ? { place: given[1], lat, lng } : null;
  }
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(text)}`, { headers: AGENT, signal: AbortSignal.timeout(8000), cache: "no-store" });
    const [hit] = (await res.json()) as { lat: string; lon: string }[];
    return hit ? { place: text.trim(), lat: Number(hit.lat), lng: Number(hit.lon) } : null;
  } catch {
    return null;
  }
}

/** The driving path between two points, or a straight line when the router cannot give one. */
async function road(a: LatLng, b: LatLng): Promise<LatLng[]> {
  try {
    const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=simplified&geometries=geojson`, { headers: AGENT, signal: AbortSignal.timeout(8000), cache: "no-store" });
    const path = ((await res.json()) as { routes?: { geometry: { coordinates: [number, number][] } }[] }).routes?.[0]?.geometry.coordinates;
    if (path && path.length > 1) return [a, ...path.map(([lng, lat]): LatLng => [lat, lng]), b];
  } catch {
    // straight line below
  }
  return [a, b];
}

export type RouteInput = { origin: string; portOut: string | null; portIn: string | null; destination: string; mode: ShipmentMode };

/**
 * Builds the route. Places already on `previous` under the same text are not looked up again, and
 * unchanged legs keep their path. Returns the field that could not be found instead of guessing.
 */
export async function buildRoute(input: RouteInput, previous?: { route: Route; mode: ShipmentMode }): Promise<{ route: Route } | { missing: StopRole }> {
  const wanted: [StopRole, string | null][] = [["origin", input.origin], ["portOut", input.portOut], ["portIn", input.portIn], ["destination", input.destination]];
  const stops: Stop[] = [];
  let lookups = 0;
  for (const [role, text] of wanted) {
    if (!text) continue;
    const old = previous?.route.stops.find((s) => s.place === text);
    if (old) {
      stops.push({ ...old, role });
      continue;
    }
    if (lookups++) await pause(1100); // at most one lookup a second
    const point = await locate(text);
    if (!point) return { missing: role };
    stops.push({ role, ...point });
  }

  const legs: LatLng[][] = [];
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, b] = [stops[i], stops[i + 1]];
    const mode = stops.length === 4 && i !== 1 ? "ROAD" : input.mode;
    const from: LatLng = [a.lat, a.lng];
    const to: LatLng = [b.lat, b.lng];
    legs.push(mode === "ROAD" ? await road(from, to) : greatCircle(from, to));
  }
  return { route: { stops, legs } };
}
