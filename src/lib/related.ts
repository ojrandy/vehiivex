/** Picks related links by shared title words. Used to interlink blog posts and products. */
const STOP = new Set("a an and are at be best can do does for from golf cart carts golfcarts how in is it of on or our the to what when why with you your whisper electric".split(" "));

const words = (s: string) =>
  new Set(s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w)).map((w) => w.replace(/(ies)$/, "y").replace(/(?<!s)s$/, "").replace(/y$/, "i")));

/** The `n` closest items. Ties are broken by a hash of both names, so links spread over the whole list instead of piling on the first few. */
export function closest<T>(items: T[], about: string, name: (item: T) => string, n: number): T[] {
  const target = words(about);
  const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  return items
    .map((item) => ({ item, score: [...words(name(item))].filter((w) => target.has(w)).length, tie: hash(about + name(item)) }))
    .sort((a, b) => b.score - a.score || a.tie - b.tie)
    .slice(0, n)
    .map((x) => x.item);
}
