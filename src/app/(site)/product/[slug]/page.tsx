import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogLinks } from "@/components/blog/blog-links";
import { CarDetail } from "@/components/cars/car-detail";
import { VideoLoader } from "@/components/home/video-loader";
import { Pill } from "@/components/home/pill";
import { Configurator } from "@/components/product/configurator";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductTabs } from "@/components/product/product-tabs";
import { ShopProduct } from "@/components/shop/shop-product";
import { getProduct, getProducts } from "@/lib/catalog";
import type { CatalogProduct } from "@/lib/catalog-types";
import { getShopItem } from "@/lib/shop";
import { fixLinks, OG_IMAGE, seoDescription, seoTitle } from "@/lib/seo";

export async function generateStaticParams() {
  // Only the golf carts are prerendered; the ~800 shop items render on first visit and are then cached (keeps the deploy small).
  const carts = await getProducts();
  return carts.map((p) => ({ slug: p.slug }));
}

const stripHtml = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const videoId = (u: string) => {
  try {
    return new URL(u).searchParams.get("v") ?? "";
  } catch {
    return "";
  }
};

/** Spec sheets hosted by us are only linked when the file is really there. */
const sheetExists = (url: string) => !url.startsWith("/") || (!url.startsWith("/wp-") && existsSync(path.join(/* turbopackIgnore: true */ process.cwd(), "public", url)));

/** Units of the same model share a title; the stock or VIN ending keeps each one unique. */
const unit = (slug: string) => {
  const tail = slug.split("-").pop() ?? "";
  return (/\d/.test(tail) && tail.length >= 6) || /^[0-9a-f]{8}$/.test(tail) ? ` #${tail.slice(-6).toUpperCase()}` : /^\d$/.test(tail) ? ` (${tail})` : "";
};

function meta(slug: string, title: string, description: string | undefined, image: string | null | undefined): Metadata {
  return { title, description, alternates: { canonical: `/product/${slug}/` }, openGraph: { title, description, images: [image || OG_IMAGE] } };
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) {
    const item = await getShopItem(slug);
    if (!item) return {};
    const heading = item.category === "cars" ? `Used ${item.name.replace(/^used /i, "")} for Sale` : item.name;
    // partner cars often share year, make and trim
    const suffix = /-(\d|[0-9a-f]{8})$/.test(item.slug) ? unit(item.slug) : "";
    const title = seoTitle(heading);
    return meta(item.slug, title + suffix, seoDescription(item.summary, item.body) ?? `${item.name} for sale. Ask about it or reserve it online.`, item.image);
  }
  const suffix = p.kind === "inventory" ? unit(p.slug) : "";
  const title = p.kind === "accessory" ? seoTitle(`${p.name} for Golf Carts`) : seoTitle(p.seo.title) + suffix;
  const description = seoDescription(p.seo.description, p.shortHtml, p.tabs[0]?.html) ?? `${p.name}${suffix} golf cart for sale. See photos and price, and ask about it online.`;
  return meta(p.slug, title, description, p.images[0]?.url);
}

function jsonLd(p: CatalogProduct) {
  const price = p.price.price ?? p.price.cash;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.slug,
    brand: { "@type": "Brand", name: "Whisper" },
    image: p.images.map((i) => i.url),
    description: stripHtml(p.shortHtml || p.tabs[0]?.html || p.seo.description).slice(0, 500),
    url: `/product/${p.slug}/`,
    ...(price != null && { offers: { "@type": "Offer", priceCurrency: "USD", price: p.price.cash ?? price, availability: p.availability === "AVAILABLE" ? "https://schema.org/InStock" : "https://schema.org/SoldOut", url: `/product/${p.slug}/` } }),
    ...(p.rating != null && p.reviewCount != null && { aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviewCount } }),
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getProduct(slug), getProducts()]);
  if (!p) {
    const item = await getShopItem(slug);
    if (!item) notFound();
    return item.category === "cars" ? <CarDetail item={item} /> : <ShopProduct item={item} />;
  }

  const related = p.related.map((s) => all.find((x) => x.slug === s)).filter((x): x is CatalogProduct => Boolean(x));
  const [first, ...moreVideos] = p.videos;
  const crumb = p.kind === "cart" ? "Carts" : p.kind === "inventory" ? "Inventory" : "Accessories";

  return (
    <div className="mx-auto max-w-[1201px] px-5 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="py-6 text-sm text-label-muted">
        <Link href="/shop-all/">Golf Carts</Link> / {crumb} / <span aria-current="page">{p.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_550px] lg:gap-8">
        <div className="min-w-0">
          <ProductGallery images={p.images} name={p.name} />
          {p.shortHtml && <div className="copy mt-6 text-base leading-6 [&_a]:underline [&_p]:mb-4" dangerouslySetInnerHTML={{ __html: fixLinks(p.shortHtml) }} />}
        </div>
        <Configurator
          slug={p.slug}
          name={p.name}
          isCart={p.kind === "cart"}
          price={p.price}
          options={p.options}
          rating={p.rating}
          reviewCount={p.reviewCount}
          infoSheetUrl={p.infoSheetUrl && sheetExists(p.infoSheetUrl) ? p.infoSheetUrl : null}
          image={p.images[0]?.url ?? null}
          oneOff={p.oneOff}
          availability={p.availability}
        />
      </div>

      {first && (
        <section aria-labelledby="video-h" className="mx-auto mt-16 max-w-[1000px]">
          <h2 id="video-h" className="mb-4 text-center text-[32px] leading-[48px] font-bold">Check Out This Detailed Video</h2>
          <VideoLoader videoId={videoId(first)} title={`${p.name} detailed video`} />
          {moreVideos.length > 0 && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {moreVideos.map((v) => (
                <VideoLoader key={v} videoId={videoId(v)} title={`${p.name} video`} />
              ))}
            </div>
          )}
        </section>
      )}

      <ProductTabs tabs={p.tabs.map((t) => ({ ...t, html: fixLinks(t.html).replace(/<(\/?)h6\b/g, "<$1h3").replace(/<a\b[^>]*href="(\/media\/[^"]+\.pdf)"[^>]*>/g, (a, u: string) => (sheetExists(u) ? a : "<a>")) }))} />

      <BlogLinks about={p.name} />

      {related.length > 0 && (
        <section aria-labelledby="related-h" className="mt-16 mb-16">
          <h2 id="related-h" className="text-center text-[50px] leading-[75px] font-bold">Related Products</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="flex flex-col items-center text-center">
                <Link href={`/product/${r.slug}/`} className="block w-full bg-menu-bg">
                  {r.images[0] && <Image src={r.images[0].url} alt={r.images[0].alt || r.name} width={380} height={285} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[4/3] w-full object-contain" />}
                </Link>
                <h3 className="mt-4 text-2xl font-semibold">{r.name}</h3>
                <Pill href={`/product/${r.slug}/`} className="mt-4 min-h-[48px]">Shop now</Pill>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
