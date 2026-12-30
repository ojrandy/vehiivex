import Link from "next/link";
import { getPosts } from "@/lib/content";
import { closest } from "@/lib/related";

/** "From the blog": guides closest to what the visitor is looking at. */
export async function BlogLinks({ about, title = "From the blog", exclude }: { about: string; title?: string; exclude?: string }) {
  const all = await getPosts();
  const posts = closest(all.filter((p) => p.slug !== exclude), about, (p) => p.title, exclude ? 3 : 4);
  // The next post in date order is always linked too, so every post has a way in.
  const at = all.findIndex((p) => p.slug === exclude);
  const next = at >= 0 ? all[(at + 1) % all.length] : undefined;
  if (next && next.slug !== exclude && !posts.includes(next)) posts.push(next);
  if (posts.length === 0) return null;
  return (
    <section aria-label={title} className="my-14">
      <h2 className="mb-4 text-[28px] leading-[1.2] font-bold">{title}</h2>
      <ul className="grid gap-x-8 md:grid-cols-2">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link href={`/${p.slug}/`} className="flex min-h-11 items-center py-2 font-semibold hover:text-brand-red hover:underline">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
