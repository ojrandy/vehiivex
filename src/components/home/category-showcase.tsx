import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ShopCard } from "@/components/shop/shop-card";
import type { ShopCardData } from "@/lib/shop";
import type { ShopCategory } from "@/lib/shop-categories";

/** A category banner beside its products. The two halves slide in from opposite sides at the same time. */
export function CategoryShowcase({ category, text, count, products, flip }: { category: ShopCategory; text: string; count: number; products: ShopCardData[]; flip: boolean }) {
  const id = `show-${category.slug}`;
  const href = `/shop/${category.slug}/`;
  return (
    <section aria-labelledby={id} className="mx-auto mt-16 grid max-w-[1218px] gap-5 px-6 lg:grid-cols-4">
      <div data-reveal={flip ? "right" : "left"} className={`relative flex min-h-[260px] flex-col justify-end overflow-clip rounded-[14px] bg-dark p-6 text-paper ${flip ? "lg:order-2" : ""}`}>
        <div className="parallax-band absolute inset-x-0">
          <Image src={category.image} alt="" fill sizes="(min-width: 1024px) 290px, 100vw" className="object-cover" />
        </div>
        <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/45 to-transparent" />
        <p className="relative text-xs font-bold tracking-[0.15em] uppercase">{count} {count === 1 ? "listing" : "listings"}</p>
        <h2 id={id} className="headline relative mt-1 text-[28px] leading-8">{category.name}</h2>
        <p className="relative mt-2 text-sm leading-5 text-paper/85">{text}</p>
        <Link href={href} className="slant relative mt-4 inline-flex h-11 w-fit items-center gap-2 bg-brand-red px-7 text-sm font-bold uppercase hover:bg-brand-red-dark focus-visible:underline">
          Shop all <ChevronRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      {/* 2 x 2 on small screens, one row of 3 beside the banner */}
      <ul className={`grid grid-cols-2 gap-3 md:gap-5 lg:col-span-3 lg:grid-cols-3 lg:[&>li:nth-child(n+4)]:hidden ${flip ? "lg:order-1" : ""}`}>
        {products.map((p) => (
          <ShopCard key={p.slug} item={p} />
        ))}
      </ul>
    </section>
  );
}
