/**
 * Old golfcarts.com URLs that no longer exist in this app (docs/02 rule: anything dropped gets a 301).
 * Paths are written with a trailing slash; `next.config.ts` turns each entry into a permanent redirect.
 * Add a line here whenever a public URL changes.
 */
export const REDIRECTS: { from: string; to: string }[] = [
  // Live-site inventory filter URLs; the filtered lists are their own pages here.
  { from: "/inventory-golf-carts/inventory/:filter(.*New.*)/:rest*/", to: "/new-inventory-golf-carts/" },
  { from: "/inventory-golf-carts/inventory/:filter(.*Pre-Owned.*)/:rest*/", to: "/pre-owned-inventory-golf-carts/" },
  // /shop/ is no longer redirected: it is the multi-category shop.
  // Header "Shop Now" target on the live site (no page of its own in the sitemap).
  { from: "/shop-golf-carts/", to: "/shop-all/" },
  // Old-company merger announcement, unpublished in the rebrand.
  { from: "/golfcarts-com-is-now-part-of-whisper-outdoor/", to: "/blog/" },
  // No customer accounts in V1 (docs/01); the contact page is the closest useful landing.
  { from: "/my-account/", to: "/contact-us/" },
  // Offers of the previous business, removed in the VehiiveX rebrand.
  { from: "/coupon/", to: "/" },
  { from: "/coupon-form/", to: "/" },
  { from: "/nextdoor/", to: "/" },
  { from: "/thank-you-for-entering/", to: "/" },
  { from: "/grand-opening/", to: "/" },
  { from: "/sitemap/", to: "/" },
  { from: "/wells-fargo/", to: "/financing/" },
  // Cars have their own search page.
  { from: "/shop/cars/", to: "/cars-for-sale/" },
];
