import { SITE_NAME } from "./brand";

/** Share image for pages without a photo of their own. */
export const OG_IMAGE = "/images/brand/og.jpg";

const text = (s: string) =>
  s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&#8217;/g, "'").replace(/\s*\[(…|&hellip;)\]\s*$/, "").replace(/\s+/g, " ").trim();

const cut = (s: string, max: number) => (s.length <= max ? s : s.slice(0, s.lastIndexOf(" ", max)).replace(/[\s,;:.|–-]+$/, ""));

/** Search results cut titles near 60 characters: drop the site name first, then trim at a word. */
export function seoTitle(raw: string): string {
  const t = text(raw);
  if (t.length <= 60) return t;
  const bare = t.replace(new RegExp(`\\s*[-|–]\\s*${SITE_NAME}$`), "");
  return cut(bare, 60);
}

/** Plain text of at most 155 characters, from a description or a page body. */
export function seoDescription(...sources: (string | null | undefined)[]): string | undefined {
  for (const s of sources) {
    const t = text(s ?? "");
    if (t) return t.length <= 155 ? t : `${cut(t, 154)}…`;
  }
}

/** Old-site links inside imported HTML: add the trailing slash, move dead pages, and return null for files that are gone. */
export function fixHref(href: string): string | null {
  const path = href.replace(/^https?:\/\/(www\.)?golfcarts\.com(?=\/|$)/, "") || "/";
  if (!path.startsWith("/") || path.startsWith("//")) return href;
  if (/^\/wp-(content|json)\//.test(path)) return null;
  const filter = path.match(/^\/inventory-golf-carts\/inventory\/.*?(New|Pre-Owned)/);
  if (filter) return filter[1] === "New" ? "/new-inventory-golf-carts/" : "/pre-owned-inventory-golf-carts/";
  // old blog permalinks carried the date
  const [, p, rest] = path.replace(/^\/\d{4}\/\d{2}\/\d{2}(?=\/)/, "").match(/^([^?#]*)(.*)$/)!;
  const slashed = p.endsWith("/") || /\.[a-z0-9]{2,5}$/i.test(p) ? p : `${p}/`;
  if (slashed === "/shop-golf-carts/" || slashed === "/product/legend/") return "/shop-all/";
  return slashed + rest;
}

/** `fixHref` for HTML that is rendered without going through `clean()`. A dead link keeps its text. */
export const fixLinks = (html: string): string =>
  html.replace(/<a\b([^>]*?)\shref="([^"]*)"/gi, (_, before: string, href: string) => {
    const next = fixHref(href);
    return next === null ? `<a${before}` : `<a${before} href="${next}"`;
  });
