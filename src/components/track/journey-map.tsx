"use client";

import { useEffect, useRef, useState } from "react";
import type * as Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";
import { legMode, type Position, type Route } from "@/lib/tracking";
import type { ShipmentMode } from "@/generated/prisma/client";

/** Esri's raster basemaps: no key needed. "Ground" is satellite imagery with place names over it. */
const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services";
const tile = (name: string) => `${ESRI}/${name}/MapServer/tile/{z}/{y}/{x}`;
const LAYERS = {
  ground: { label: "Ground view", urls: [tile("World_Imagery"), tile("Reference/World_Transportation"), tile("Reference/World_Boundaries_and_Places")], credit: "Imagery &copy; Esri, Maxar, Earthstar Geographics" },
  street: { label: "Street view", urls: [tile("World_Street_Map")], credit: "Map &copy; Esri and contributors" },
};
type Layer = keyof typeof LAYERS;

/** Close enough to see roads, yards and buildings around the vehicle. */
const GROUND_ZOOM = 16;

const GLYPH: Record<ShipmentMode, string> = {
  ROAD: '<path d="M14 18V6H2v12h2m10 0h-4m4-8h5l3 4v4h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  SEA: '<path d="M2 20c2 0 2-1 5-1s3 1 5 1 2-1 5-1 3 1 5 1M4 16l-1-5 9-3 9 3-1 5M7 10V6h10v4M12 3v3"/>',
  AIR: '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z"/>',
};

type Props = { route: Route; mode: ShipmentMode; position: Position };

export function JourneyMap({ route, mode, position }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState<{ L: typeof Leaflet; map: Leaflet.Map } | null>(null);
  const [layer, setLayer] = useState<Layer>("ground");
  const bounds = useRef<Leaflet.LatLngBounds | null>(null);
  const vehicle = useRef<Leaflet.Marker | null>(null);
  /** Truck on the drives, ship or plane on the crossing. */
  const vehicleMode = legMode(route, position.leg, mode);
  // A refresh sends equal but new objects: compare by value so the map is not redrawn (and moved) each time.
  const routeKey = JSON.stringify([route, mode]);

  useEffect(() => {
    let dead = false;
    let map: Leaflet.Map | undefined;
    import("leaflet").then((L) => {
      if (dead || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false, zoomAnimation: false, worldCopyJump: true }).setView([20, 0], 2);
      setReady({ L, map });
    });
    return () => {
      dead = true;
      map?.remove();
      setReady(null);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const { L, map } = ready;
    const group = L.layerGroup(LAYERS[layer].urls.map((url, i) => L.tileLayer(url, { maxZoom: 19, maxNativeZoom: 18, attribution: i === 0 ? LAYERS[layer].credit : undefined }))).addTo(map);
    return () => {
      group.remove();
    };
  }, [ready, layer]);

  useEffect(() => {
    if (!ready) return;
    const { L, map } = ready;
    const [path, kind] = JSON.parse(routeKey) as [Route, ShipmentMode];
    const group = L.layerGroup().addTo(map);
    path.legs.forEach((leg, i) => {
      const dashed = legMode(path, i, kind) !== "ROAD";
      L.polyline(leg, { className: "track-casing", interactive: false }).addTo(group);
      L.polyline(leg, { className: dashed ? "track-line track-line-dashed" : "track-line", interactive: false }).addTo(group);
    });
    path.stops.forEach((stop, i) => {
      const at = i === 0 ? path.legs[0][0] : path.legs[i - 1][path.legs[i - 1].length - 1];
      const name = document.createElement("span");
      name.textContent = stop.place;
      L.marker(at, { icon: L.divIcon({ className: `track-stop${i === path.stops.length - 1 ? " track-stop-end" : ""}`, iconSize: [16, 16] }), title: stop.place, alt: stop.place }).bindTooltip(name, { direction: "top", offset: [0, -8] }).addTo(group);
    });
    bounds.current = L.latLngBounds(path.legs.flat());
    map.fitBounds(bounds.current, { padding: [40, 40], maxZoom: 13 });
    return () => {
      group.remove();
    };
  }, [ready, routeKey]);

  useEffect(() => {
    if (!ready) return;
    const { L, map } = ready;
    const label = position.estimated ? "Estimated position of your delivery" : "Last confirmed location of your delivery";
    const icon = L.divIcon({
      className: `track-pin${position.estimated ? " track-pin-moving" : ""}`,
      iconSize: [40, 40],
      html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPH[vehicleMode]}</svg>`,
    });
    vehicle.current = L.marker([position.lat, position.lng], { icon, title: label, alt: label, zIndexOffset: 1000 }).addTo(map);
    return () => {
      vehicle.current?.remove();
      vehicle.current = null;
    };
  }, [ready, vehicleMode, position.lat, position.lng, position.estimated]);

  const button = "h-9 px-3 text-[13px] font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-red";
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-dark p-2">
        <div role="group" aria-label="Map style" className="flex">
          {(Object.keys(LAYERS) as Layer[]).map((k) => (
            <button key={k} type="button" aria-pressed={layer === k} onClick={() => setLayer(k)} className={`${button} ${layer === k ? "bg-brand-red text-paper" : "bg-paper text-ink hover:bg-panel"}`}>
              {LAYERS[k].label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => ready?.map.setView([position.lat, position.lng], GROUND_ZOOM)} className={`${button} bg-paper text-ink hover:bg-panel`}>
            Zoom to vehicle
          </button>
          <button type="button" onClick={() => bounds.current && ready?.map.fitBounds(bounds.current, { padding: [40, 40] })} className={`${button} bg-paper text-ink hover:bg-panel`}>
            Whole route
          </button>
        </div>
      </div>
      <div ref={el} role="region" aria-label="Map of the delivery route" className="isolate h-[420px] bg-panel md:h-[520px]" />
    </div>
  );
}
