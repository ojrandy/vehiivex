import "server-only";
import type { CarAttrs } from "./car-types";
import { getShopItems, type ShopItem } from "./shop";

// `body` on a car is the body style. The listing's own `body` is its description HTML, so it is left out here.
export type Car = Omit<ShopItem, "body"> & CarAttrs & { year: number | null; make: string; model: string };

export function toCar(item: ShopItem): Car {
  const year = Number(item.name.match(/\b(19|20)\d{2}\b/)?.[0]) || null;
  // Listings added without a model fall back to the words after the year and make.
  const rest = item.name.replace(String(year ?? ""), "").replace(item.brand, "").trim();
  return { ...item, ...item.car, body: item.car?.body, year, make: item.brand, model: item.car?.model || rest };
}

/** Every published car: featured, then those with a photo, then newest. */
export async function getCars(): Promise<Car[]> {
  const items = await getShopItems(["cars"]);
  return items.map(toCar).sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.images.length > 0) - Number(a.images.length > 0) || b.date.localeCompare(a.date) || a.name.localeCompare(b.name));
}

export const makesAndModels = (cars: Car[]) =>
  [...new Set(cars.map((c) => c.make))].sort().map((make) => ({
    make,
    models: [...new Set(cars.filter((c) => c.make === make).map((c) => c.model))].sort(),
  }));
