import { SITE_NAME } from "@/lib/brand";
import Image from "next/image";
import Link from "next/link";
import { BlogLinks } from "@/components/blog/blog-links";
import { ShopCard } from "@/components/shop/shop-card";
import type { Post } from "@/lib/content";
import { closest } from "@/lib/related";
import { getShopCards } from "@/lib/shop";
import { MOWER_SLUGS } from "@/lib/shop-categories";
import { longDate } from "@/lib/dates";
import { clean } from "@/lib/sanitize";

export function postJsonLd(p: Post, site: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    datePublished: p.date,
    image: p.cover ? `${site}${p.cover}` : undefined,
    mainEntityOfPage: `${site}/${p.slug}/`,
    publisher: { "@type": "Organization", name: SITE_NAME },
  };
}

export async function PostView({ post, site }: { post: Post; site: string }) {
  // mower posts sell mowers; the older posts are about golf carts
  const mowers = post.category === "Mowers";
  const shelves = mowers ? MOWER_SLUGS : ["golf-carts", "golf-cart-parts"];
  const stock = (await getShopCards()).filter((p) => shelves.includes(p.category) && p.image);
  const products = closest(stock, post.title, (p) => p.name, 4);
  const link = "font-bold text-brand-red hover:underline";
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd(post, site)).replace(/</g, "\\u003c") }} />
      <header className="relative isolate overflow-hidden bg-ink text-paper">
        {post.cover && <Image src={post.cover} alt="" fill sizes="100vw" className="-z-20 object-cover" priority />}
        <div className="absolute inset-0 -z-10 bg-ink/65" aria-hidden />
        <div className="mx-auto max-w-[1280px] px-5 py-8 md:px-8 md:py-10">
          <nav aria-label="Breadcrumb" className="text-sm">
            <Link href="/">Home</Link> » <Link href="/blog/">Blog</Link>
          </nav>
          <h1 className="mt-2 max-w-[900px] text-[32px] leading-[1.2] font-bold md:text-[44px]">{post.title}</h1>
          <time dateTime={post.date} className="mt-3 block text-sm font-semibold">
            {longDate(post.date)}
          </time>
        </div>
      </header>
      <div className="rich mx-auto max-w-[1280px] px-5 py-10 md:px-8 [&_h2]:text-[32px] [&_h2]:font-normal md:[&_h2]:text-[40px]" dangerouslySetInnerHTML={{ __html: clean(post.body) }} />
      <div className="mx-auto max-w-[1280px] px-5 pb-16 md:px-8">
        <section aria-labelledby="shop-h">
          <h2 id="shop-h" className="mb-4 text-[28px] leading-[1.2] font-bold">Shop related products</h2>
          <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {products.map((p) => (
              <ShopCard key={p.slug} item={p} />
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <Link href={mowers ? "/shop/zero-turn-mowers/" : "/shop/golf-carts/"} className={link}>{mowers ? "All zero-turn mowers" : "All golf carts"}</Link>
            <Link href={mowers ? "/shop/mower-parts/" : "/shop/golf-cart-parts/"} className={link}>{mowers ? "Mower parts" : "Golf cart parts"}</Link>
            <Link href="/cars-for-sale/" className={link}>Used cars for sale</Link>
          </p>
        </section>
        <BlogLinks about={post.title} title="Related articles" exclude={post.slug} />
      </div>
    </article>
  );
}
