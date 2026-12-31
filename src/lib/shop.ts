import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { CarAttrs } from "./car-types";
import { getProducts } from "./catalog";
import baseJson from "../../data/shop-products.json";
import extraJson from "../../data/shop-extra.json";
import mowerJson from "../../data/mower-products.json";
import partnerJson from "../../data/partner-cars.json";

/** Store exports, the hand-written scooter and car listings, the mower catalog and the affiliate partners' cars. */
const itemsJson = [...baseJson, ...extraJson, ...mowerJson, ...partnerJson] as typeof baseJson;

/**
 * Multi-category shop products (category kind SHOP). The database is the source of truth; the import
 * file is the fallback when it is unreachable or empty (same pattern as src/lib/catalog.ts).
 */
export type ShopCardData = {
  slug: string;
  name: string;
  category: string;
  brand: string;
  price: number | null;
  was: number | null;
  image: string | null;
  featured: boolean;
  date: string;
  currency?: CarAttrs["currency"];
};
export type ShopItem = ShopCardData & { images: { url: string; alt: string }[]; summary: string; body: string; oneOff: boolean; availability: "AVAILABLE" | "RESERVED" | "SOLD"; car?: CarAttrs };

type Specs = { shop?: { summary?: string; featured?: boolean; date?: string; car?: CarAttrs } };

const fromJson = (j: (typeof itemsJson)[number]): ShopItem => ({
  slug: j.slug,
  name: j.name,
  category: j.category,
  brand: j.brand,
  price: j.price,
  was: j.was,
  image: j.images[0]?.url ?? null,
  images: j.images,
  summary: j.summary,
  body: j.body,
  featured: j.featured,
  date: j.date,
  oneOff: (j as { oneOff?: boolean }).oneOff ?? (j.category === "cars" || j.category === "scooters"),
  availability: "AVAILABLE",
  car: (j as { car?: CarAttrs }).car,
});

const card = ({ slug, name, category, brand, price, was, image, featured, date, car }: ShopItem): ShopCardData => ({ slug, name, category, brand, price, was, image, featured, date, currency: car?.currency });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function fromRow(r: any): ShopItem {
  const s = ((r.specs ?? {}) as Specs).shop ?? {};
  const images = ((r.images as { url: string; alt?: string }[]) ?? []).map((i) => ({ url: i.url, alt: i.alt || r.name }));
  const body: string = r.description ?? "";
  const price: number | null = r.factoryPrice;
  return {
    slug: r.slug,
    name: r.name,
    category: r.category.slug,
    brand: r.brand,
    price,
    was: r.msrp != null && price != null && r.msrp > price ? r.msrp : null,
    image: images[0]?.url ?? null,
    images,
    summary: s.summary || body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 320),
    body,
    featured: s.featured ?? false,
    date: s.date ?? "",
    oneOff: r.oneOff ?? false,
    availability: r.availability ?? "AVAILABLE",
    car: s.car,
  };
}

/** The golf cart category lists this many: the store export first, topped up from the older cart catalog. */
const GOLF_CARTS_LISTED = 250;

async function withCatalogCarts(cards: ShopCardData[]): Promise<ShopCardData[]> {
  const room = Math.max(0, GOLF_CARTS_LISTED - cards.filter((c) => c.category === "golf-carts").length);
  const extra = (await getProducts())
    .filter((p) => p.kind !== "accessory" && p.published && p.availability !== "SOLD" && p.images.length > 0)
    // current models before individual inventory units
    .sort((a, b) => Number(a.kind !== "cart") - Number(b.kind !== "cart") || a.slug.localeCompare(b.slug))
    .slice(0, room)
    .map((p) => ({ slug: p.slug, name: p.name, category: "golf-carts", brand: "Whisper", price: p.price.price ?? p.price.cash, was: null, image: p.images[0].url, featured: false, date: "" }));
  return [...cards, ...extra];
}

/** Card data for every published shop product. */
export async function getShopCards(): Promise<ShopCardData[]> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");
  try {
    const { db } = await import("@/lib/db");
    const rows = await db.product.findMany({
      where: { published: true, category: { kind: "SHOP" } },
      select: { slug: true, name: true, brand: true, factoryPrice: true, msrp: true, images: true, specs: true, category: { select: { slug: true } } },
    });
    if (rows.length > 0) return withCatalogCarts(rows.map((r) => card(fromRow(r))));
  } catch {
    // DB not reachable: use the import file.
  }
  return withCatalogCarts(itemsJson.map((j) => card(fromJson(j))));
}

export async function getShopItem(slug: string): Promise<ShopItem | null> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");
  try {
    const { db } = await import("@/lib/db");
    const row = await db.product.findUnique({ where: { slug }, include: { category: true } });
    // A row that exists wins, so unpublishing in the dashboard really hides the product.
    if (row) return row.published && row.category.kind === "SHOP" ? fromRow(row) : null;
  } catch {
    // import file fallback
  }
  const j = itemsJson.find((x) => x.slug === slug);
  return j ? fromJson(j) : null;
}

/** Every published product of the given categories, with its description. */
export async function getShopItems(categories: string[]): Promise<ShopItem[]> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");
  try {
    const { db } = await import("@/lib/db");
    const rows = await db.product.findMany({ where: { published: true, category: { kind: "SHOP", slug: { in: categories } } }, include: { category: true }, orderBy: { name: "asc" } });
    if (rows.length > 0) return rows.map(fromRow);
  } catch {
    // import file fallback
  }
  return itemsJson.filter((j) => categories.includes(j.category)).map(fromJson);
}
