// Plain JS on purpose: the cPanel host cannot compile TypeScript configs. Node strips the types from redirects.ts.
import { readFileSync } from "node:fs";
import { REDIRECTS } from "./src/lib/redirects.ts";

const isDev = process.env.NODE_ENV !== "production";

// Affiliate car photos are served from the partners' image hosts. The known ones are listed so a running server
// has them; hosts new in a later feed are picked up from the imported file at the next start.
const feedHosts = JSON.parse(readFileSync(new URL("./data/partner-cars.json", import.meta.url), "utf8")).flatMap((c) => c.images.map((i) => new URL(i.url).hostname));
const partnerHosts = [...new Set([
  "images.autotrader.com",
  "cdnrs.inventoryrsc.com",
  "cdn.inventoryrsc.com",
  "audisotckimages.inventoryrsc.com",
  "listings-prod.tcimg.net",
  ...feedHosts,
])];

/**
 * CSP. Next inlines small hydration scripts, so script-src needs 'unsafe-inline' (a nonce would make every page dynamic,
 * which cacheComponents prerendering rules out). 'unsafe-eval' is dev only (React refresh).
 * YouTube is the only third-party embed; OSM and Esri tiles feed the Leaflet maps; Vercel Blob serves uploaded images.
 */
// Smartsupp live chat (script, websocket, widget iframe, assets).
const SS = "https://*.smartsuppchat.com https://*.smartsupp.com https://*.smartsuppcdn.com https://*.smartsupp-widget.com";
const SS_WS = "wss://*.smartsuppchat.com wss://*.smartsupp.com";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${SS}${isDev ? " 'unsafe-eval'" : ""}`,
  `style-src 'self' 'unsafe-inline' ${SS}`,
  `img-src 'self' data: blob: ${SS} https://*.public.blob.vercel-storage.com https://tile.openstreetmap.org https://*.tile.openstreetmap.org https://server.arcgisonline.com https://i.ytimg.com ${partnerHosts.map((h) => `https://${h}`).join(" ")}`,
  `font-src 'self' data: ${SS}`,
  `connect-src 'self' ${SS} ${SS_WS}` + (isDev ? " ws:" : ""),
  `frame-src https://www.youtube-nocookie.com https://www.youtube.com ${SS}`,
  `media-src 'self' https://*.public.blob.vercel-storage.com ${SS}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=(), usb=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

/** @type {import("next").NextConfig} */
const nextConfig = {
  // STANDALONE=1 builds a self-contained bundle for hosts whose file limit cannot take a full npm install.
  output: process.env.STANDALONE === "1" ? "standalone" : undefined,
  trailingSlash: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: ["*.public.blob.vercel-storage.com", ...partnerHosts].map((hostname) => ({ protocol: "https", hostname })),
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Receipt uploads are capped at 4 MB; the default Server Action body limit is 1 MB.
  experimental: { inlineCss: true, serverActions: { bodySizeLimit: "5mb" }, optimizePackageImports: ["lucide-react", "radix-ui"] },
  async headers() {
    const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/media/:path*", headers: longCache },
      { source: "/images/:path*", headers: longCache },
    ];
  },
  async redirects() {
    return REDIRECTS.map((r) => ({ source: r.from, destination: r.to, permanent: true }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
