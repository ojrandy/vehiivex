// Turns the affiliate partners' feed files (data/feeds/) into data/partner-cars.json. See data/feeds/README.md.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const PARTNERS = {
  usedcars: { name: "UsedCars.com", currency: "USD", limit: 250 },
  autotrader: { name: "Autotrader", currency: "GBP", limit: 100 },
};
const RENAME = { petrol: "Gasoline", gas: "Gasoline", saloon: "Sedan", estate: "Wagon", pickup: "Truck", "pick-up": "Truck", suv: "SUV" };

export function parseCsv(text) {
  const rows = [[""]];
  let quoted = false;
  const s = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  for (let i = 0; i < s.length; i++) {
    const row = rows.at(-1), c = s[i];
    if (quoted) {
      if (c !== '"') row[row.length - 1] += c;
      else if (s[i + 1] === '"') { row[row.length - 1] += '"'; i++; }
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push("");
    else if (c === "\n") rows.push([""]);
    else row[row.length - 1] += c;
  }
  const [head, ...body] = rows.filter((r) => r.length > 1 || r[0]);
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim().toLowerCase(), r[i] ?? ""])));
}

// Feeds often leave out the body style; pickups and vans are recognised by their model name.
const TRUCKS = /\b(F-?[1234]50|Silverado|Sierra|Tacoma|Tundra|Ranger|Frontier|Ridgeline|Gladiator|Maverick|Santa Cruz|Ram [1234]500|Nissan Titan|Chevrolet Colorado|GMC Canyon)\b/i;
const VANS = /\b(Transit|Econoline|Sprinter|ProMaster|Metris|NV200|Sienna|Odyssey|Pacifica|Grand Caravan|Sedona|Kia Carnival|Town (&|and) Country|Chevrolet Express|GMC Savana)\b/i;
export const truckOrVan = (make, model) => (TRUCKS.test(`${make} ${model}`) ? "Truck" : VANS.test(`${make} ${model}`) ? "Van" : "");

const text = (v) => String(v ?? "").trim();
const int = (v) => (/\d/.test(text(v)) ? Math.round(Number(text(v).replace(/[^\d.]/g, ""))) : null);
const term = (v) => {
  const t = text(v);
  return RENAME[t.toLowerCase()] ?? (t ? t[0].toUpperCase() + t.slice(1) : "");
};
const https = (v) => (/^https:\/\/\S+$/.test(text(v)) ? text(v) : "");
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const paragraphs = (s) => (!s || /<[a-z][^>]*>/i.test(s) ? s : s.split(/\n{2,}/).map((p) => `<p>${escape(p)}</p>`).join("\n"));

/** One feed row -> a shop listing, or a string saying why it was skipped. */
export function toListing(key, row, date) {
  const partner = PARTNERS[key];
  // UsedCars.com's export names some columns differently.
  const id = text(row.id || row.listing_id), url = https(row.url || row.listing_url), year = int(row.year), make = text(row.make), model = text(row.model), price = int(row.price || row.price_usd);
  if (!id || !url || !year || !make || !model || !price) return `${id || "(no id)"}: needs id, https url, year, make, model and price`;

  const name = [year, make, model, text(row.trim)].filter(Boolean).join(" ");
  // Without a body column, take the body style only when the model or trim names it.
  const named = `${model} ${text(row.trim)}`.match(/\b(Sedan|Coupe|Convertible|Cabriolet|Hatchback|Wagon)\b/i)?.[0];
  const body = term(row.body) || truckOrVan(make, model) || term(named?.replace(/cabriolet/i, "Convertible"));
  const fuel = term(row.fuel) || (text(row.electric).toLowerCase() === "yes" ? "Electric" : "");
  const car = Object.fromEntries(
    Object.entries({ model, body, mileage: int(row.mileage), fuel, transmission: term(row.transmission), drivetrain: text(row.drivetrain), color: text(row.color), source: partner.name, sourceUrl: url, currency: partner.currency }).filter(([, v]) => v !== "" && v != null),
  );
  // Our own wording, built from the facts: the meta description must not repeat the partner's text.
  const money = `${partner.currency === "GBP" ? "£" : "$"}${price.toLocaleString("en-US")}`;
  const miles = car.mileage != null ? ` with ${car.mileage.toLocaleString("en-US")} miles` : "";
  const traits = [car.color, car.transmission?.toLowerCase(), car.fuel?.toLowerCase(), car.body && (car.body === "SUV" ? car.body : car.body.toLowerCase())].filter(Boolean).join(", ");
  const summary = `Used ${name} for sale at ${money}${miles}.${traits ? ` ${traits[0].toUpperCase()}${traits.slice(1)}.` : ""}`;

  // No description in the feed: list the facts it does give, in our own words.
  const facts = [
    text(row.city) && `Located in ${[text(row.city), text(row.state)].filter(Boolean).join(", ")}.`,
    int(row.mpg_combined) && `Fuel economy: ${int(row.mpg_combined)} mpg combined.`,
    int(row.ev_range_miles) && `Electric range: ${int(row.ev_range_miles)} miles.`,
    text(row.dealer_fees).toLowerCase() === "may apply extra" && "Dealer fees may be charged on top of the price.",
    text(row.dealer_fees).toLowerCase() === "included" && "Dealer fees are included in the price.",
  ].filter(Boolean);
  const description = paragraphs(text(row.description)) || (facts.length ? `<ul>\n${facts.map((f) => `<li>${escape(f)}</li>`).join("\n")}\n</ul>` : "");

  const images = (Array.isArray(row.images) ? row.images : text(row.images).split("|")).map((u) => https(text(u).replace(/^http:/, "https:"))).filter(Boolean);
  const hash = createHash("sha1").update(`${key}:${id}`).digest("hex").slice(0, 8);
  return {
    slug: `used-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) + `-${hash}`,
    name,
    category: "cars",
    brand: make,
    condition: "Pre-Owned",
    price,
    was: null,
    summary,
    body: description,
    featured: false,
    date,
    images: images.map((u, i) => ({ url: u, alt: `Used ${name}, photo ${i + 1}` })),
    car,
  };
}

function main() {
  const out = "data/partner-cars.json";
  const before = JSON.parse(readFileSync(out, "utf8"));
  const dates = new Map(before.map((p) => [p.slug, p.date]));
  const now = new Date().toISOString().slice(0, 19).replace("T", " ");
  const all = [];
  for (const [key, partner] of Object.entries(PARTNERS)) {
    const file = [`data/feeds/${key}.json`, `data/feeds/${key}.csv`].find(existsSync);
    if (!file) {
      // No new file for this partner: keep what was imported last time.
      const kept = before.filter((p) => p.car.source === partner.name);
      all.push(...kept);
      console.log(`${partner.name}: no feed file, kept ${kept.length}`);
      continue;
    }
    const raw = readFileSync(file, "utf8");
    const rows = file.endsWith(".json") ? JSON.parse(raw) : parseCsv(raw);
    const good = new Map(), skipped = [];
    for (const row of rows) {
      const p = toListing(key, row, now);
      if (typeof p === "string") skipped.push(p);
      else if (good.size < partner.limit) good.set(p.slug, { ...p, date: dates.get(p.slug) ?? now });
    }
    all.push(...good.values());
    console.log(`${partner.name}: ${good.size} of ${rows.length} rows imported (limit ${partner.limit}), ${skipped.length} invalid`);
    for (const s of skipped.slice(0, 10)) console.log(`  skipped ${s}`);
  }
  writeFileSync(out, `${JSON.stringify(all, null, 1)}\n`);
  // next.config.mjs reads the photo hosts from this file only when a server starts.
  console.log("Restart the dev server (or rebuild) so new photo hosts are allowed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
