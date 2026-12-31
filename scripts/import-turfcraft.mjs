/**
 * Builds data/mower-products.json from turfcraftpowerequipment.store (read-only: sitemap, product pages, photos).
 * Photos are resized to WebP into public/media/shop/<slug>/. Pages are cached in data/.cache/turfcraft.
 * Held back by default: used units and anything with a dealer stock number. Those are another dealer's machines
 * (Martin's Outdoor Power, Seneca Falls NY: same stock numbers and prices, their sign in the photos), so only
 * add --with-used once the owner has confirmed VehiiveX may sell them.
 * Run: `node scripts/import-turfcraft.mjs` (add --fresh to fetch the pages again).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { load } from "cheerio";
import sharp from "sharp";

const BASE = "https://turfcraftpowerequipment.store";
const CACHE = "data/.cache/turfcraft";
const FRESH = process.argv.includes("--fresh");
const WITH_USED = process.argv.includes("--with-used");
const IMPORTED = "2026-12-31 10:00:00";

async function get(url) {
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60_000), headers: { "user-agent": "catalog-import" } });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return res;
    } catch (e) {
      if (attempt === 2) throw e;
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
}

async function page(slug) {
  const file = `${CACHE}/${slug}.html`;
  if (!FRESH && existsSync(file)) return readFileSync(file, "utf8");
  const html = await (await get(`${BASE}/products/${slug}`)).text();
  writeFileSync(file, html);
  return html;
}

const tidy = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The source shop's own details and promises: VehiiveX does not make them, so the sentence is dropped. */
const THEIRS = /turfcraft|[\w.+-]+@[\w-]+\.\w+|\(?\b\d{3}\)?[-. ]\d{3}[-.]\d{4}\b|https?:\/\/|www\.|guarantee|shop[- ](certified|inspected)|free (ground )?shipping|ships? (today|same day|from)|financing|rangeline|columbia, mo|add to cart|our (shop|store|team|technicians)|contact us|call us/i;
const ours = (s) => s.split(/(?<=[.!?])\s+/).filter((x) => !THEIRS.test(x)).join(" ").trim();

const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*\*/g, "");

/** The store writes its descriptions in light markdown. */
function toHtml(markdown) {
  const out = [];
  let items = [];
  const flush = () => {
    if (items.length) out.push(`<ul>${items.map((i) => `<li>${inline(i)}</li>`).join("")}</ul>`);
    items = [];
  };
  for (const raw of String(markdown ?? "").split(/\r?\n/)) {
    const bullet = raw.match(/^\s*[-*•]\s+(.*)/);
    const heading = raw.match(/^\s*#{1,6}\s+(.*)/);
    const text = ours(tidy(bullet?.[1] ?? heading?.[1] ?? raw).replace(/^T his\b/, "This"));
    if (!text || /^\*{0,2}(description|overview|features?):?\*{0,2}$/i.test(text)) continue;
    if (bullet) items.push(text);
    else {
      flush();
      out.push(heading ? `<h3>${esc(text.replace(/\*\*/g, "").replace(/:$/, ""))}</h3>` : `<p>${inline(text)}</p>`);
    }
  }
  flush();
  return out.join("\n");
}

const ACRONYMS = new Set("EFI EVO PTO HP ZT TT KT FX CV SZ XL XR XLR EXT ROPS OEM USA II III IV SRT TLS LBX CC AWD BBC RS CMS MZ HD LE SE EV AC DC WSZK SRS ISX IS SLS SDX XD XDX CRT OHV OGS PF FW".split(" "));
/** "GRASSHOPPER - 727K EFI FRONT MOUNT - 531888T" reads better as "Grasshopper 727K EFI Front Mount – 531888T". */
function nameOf(raw, used) {
  const word = (w) => {
    if (/\d/.test(w) || ACRONYMS.has(w.replace(/[^A-Z]/g, "")) || w !== w.toUpperCase()) return w;
    return w.toLowerCase().replace(/(^|[-/("])([a-z])/g, (_, a, b) => a + b.toUpperCase());
  };
  const parts = tidy(raw).replace(/misc attachments\s*[-|]?\s*/i, "").replace(/briggs and stratton/gi, "Briggs & Stratton").replace(/\bused\b\s*/gi, "").split(/\s+[-|]\s+/).map((p) => p.split(" ").map(word).join(" "));
  // a model code repeated as "531900T-531900T", or a part that the one before already says
  const clean = parts
    .map((p) => p.replace(/^(.{3,})-\1$/i, "$1"))
    .filter((p, i, all) => !i || !all.slice(0, i).some((q) => q.toLowerCase().includes(p.toLowerCase())));
  const [brand, ...rest] = clean;
  // "Scag - Scag Tiger Cat", "Grasshopper - 2021 Grasshopper 729BT": the brand once is enough
  if (rest[0]?.toLowerCase().includes(`${brand.toLowerCase()} `)) clean.shift();
  const name = clean.length > 2 ? `${clean[0]} ${clean.slice(1, -1).join(" ")} – ${clean.at(-1)}` : clean.join(" ");
  return used ? `Used ${name}` : name;
}

function categoryOf(name, theirs) {
  if (theirs === "Replacement Crate Engines") return "mower-engines";
  if (/kit\b|baffle|aerstorm|powerfold deck|21A492R766|driftbuster|enclosure|snow ?blower for tractors|single stage snow blower for|loader|generator|tiller|LBX/i.test(name)) return "mower-parts";
  if (theirs === "Attachments" || theirs === "Accessories" || theirs === "Mower & Engine Parts") return "mower-parts";
  if (/snow|walk[- ]?behind|walk behind|push mower|stand[- ]on|v-ride|\bSFC|FW\d\d/i.test(name)) return "walk-behind-mowers";
  return "zero-turn-mowers";
}

const xml = await (await get(`${BASE}/sitemap.xml`)).text();
const slugs = [...xml.matchAll(/<loc>[^<]*\/products\/([^<]+)<\/loc>/g)].map((m) => m[1]);
mkdirSync(CACHE, { recursive: true });

const products = [];
const notes = [];
for (const slug of slugs) {
  const $ = load(await page(slug));
  const ld = $('script[type="application/ld+json"]')
    .toArray()
    .map((s) => JSON.parse($(s).text()))
    .find((x) => x["@type"] === "Product");
  if (!ld || !/^[a-z0-9-]+$/.test(slug)) {
    notes.push(`skipped ${slug}: no product data`);
    continue;
  }
  const used = /Used/.test(ld.itemCondition ?? "");
  if (!WITH_USED && (used || /stock #/i.test(ld.name))) {
    notes.push(`held back (another dealer's unit): ${tidy(ld.name)}`);
    continue;
  }
  const name = nameOf(ld.name, used);
  const category = categoryOf(ld.name, ld.category);
  const price = Math.round(Number(ld.offers?.price)) || null;
  const specs = $("dl > div")
    .toArray()
    .map((d) => [tidy($(d).find("dt").text()), tidy($(d).find("dd").text())])
    .filter(([k, v]) => k && v && !/^(sku|fulfill?ment|condition)$/i.test(k) && !THEIRS.test(v));
  const table = specs.length ? `<h3>Specifications</h3>\n<table><tbody>${specs.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>` : "";
  const text = toHtml(ld.description);
  const plain = tidy(load(text.replace(/<\/(p|li|h3)>/g, " $&")).text());
  const summary = plain.length > 60 ? (plain.length > 320 ? `${plain.slice(0, 320).replace(/\s+\S*$/, "")}…` : plain) : `${used ? "Used" : "New"} ${name.replace(/^Used /, "")}. Ask us about fitment, availability and delivery.`;

  const images = [];
  const dir = slug.slice(0, 90).replace(/-$/, "");
  for (const url of [ld.image].flat().slice(0, 10)) {
    const path = `/media/shop/${dir}/${images.length + 1}.webp`;
    try {
      if (!existsSync(`public${path}`)) {
        const data = Buffer.from(await (await get(url)).arrayBuffer());
        mkdirSync(`public/media/shop/${dir}`, { recursive: true });
        await sharp(data).rotate().resize(1200, 1200, { fit: "inside", withoutEnlargement: true }).webp({ quality: 76 }).toFile(`public${path}`);
      }
      images.push({ url: path, alt: images.length ? `${name}, photo ${images.length + 1}` : name });
    } catch (e) {
      notes.push(`photo failed for ${slug}: ${e.message}`);
    }
  }

  products.push({
    slug: dir,
    name,
    category,
    // one listing files a Husqvarna under Simplicity
    brand: /husqvarna/i.test(ld.name) ? "Husqvarna" : (ld.brand?.name ?? "Other").replace(/ Engines$/, "").replace(/^Misc.*/, "Other"),
    condition: used ? "Pre-Owned" : "New",
    // a used machine is one physical unit: it can only be sold once
    oneOff: used && (category === "zero-turn-mowers" || category === "walk-behind-mowers"),
    price,
    was: null,
    summary,
    body: [text, table].filter(Boolean).join("\n"),
    featured: images.length >= 4 && !used,
    date: IMPORTED,
    images,
  });
}

writeFileSync("data/mower-products.json", JSON.stringify(products));
const counts = {};
for (const p of products) counts[p.category] = (counts[p.category] ?? 0) + 1;
console.log(`products: ${products.length}`, counts);
console.log(`images: ${products.reduce((n, p) => n + p.images.length, 0)}, without a photo: ${products.filter((p) => !p.images.length).length}, used: ${products.filter((p) => p.condition !== "New").length}`);
if (notes.length) console.log(notes.join("\n"));
