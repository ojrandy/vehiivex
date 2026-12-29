import "server-only";
import { getShopCards, type ShopCardData } from "./shop";
import { SHOP_PICKS } from "./shop-picks";

/** Product counts and the best-looking products of each category, for the home page, menu and footer. */
export async function getShowcase(perCategory = 4) {
  const cards = await getShopCards();
  const byCategory = Map.groupBy(cards, (c) => c.category);
  const counts: Record<string, number> = {};
  const picks: Record<string, ShopCardData[]> = {};
  for (const [slug, list] of byCategory) {
    counts[slug] = list.length;
    const chosen = SHOP_PICKS[slug] ?? [];
    // hand-picked photos first, then featured, then the newest
    const rank = (c: ShopCardData) => (chosen.includes(c.slug) ? chosen.indexOf(c.slug) : chosen.length + (c.featured ? 0 : 1));
    picks[slug] = list
      .filter((c) => c.image && c.price != null)
      .sort((a, b) => rank(a) - rank(b) || b.date.localeCompare(a.date))
      .slice(0, perCategory);
  }
  return { counts, picks, total: cards.length };
}
