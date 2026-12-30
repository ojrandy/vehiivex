import { SITE_NAME, SITE_URL } from "@/lib/brand";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutIntro } from "@/components/company/about-intro";
import { MissionVision } from "@/components/company/mission-vision";
import { PageHero } from "@/components/shop/page-hero";
import { PostView } from "@/components/blog/post-view";
import { FORM_BY_SLUG, SiteForm } from "@/components/forms/site-form";
import { CouponOnly } from "@/components/site/coupon-gate";
import { getContentPage, getContentSlugs, getPost, getPosts } from "@/lib/content";
import { clean } from "@/lib/sanitize";
import { OG_IMAGE, seoDescription, seoTitle } from "@/lib/seo";

const SITE = SITE_URL;

/** Company pages open with a photo banner: [photo in public/images/company, line under the title]. */
const BANNERS: Record<string, [string, string]> = {
  "about-us": ["lot", "Who we are, what we are here to do and how to reach us."],
  "contact-us": ["support", "Questions about a listing or an order? Send us a message."],
  help: ["support", "Tell us what you need and we will get back to you."],
  financing: ["showroom", "Tell us which vehicle you are interested in."],
  "request-appointment": ["keys", "Pick a time to see the vehicle you like."],
  "returns-and-refunds": ["support", "What to know before and after you buy."],
};

/**
 * Flat top-level URLs: content pages (Page table) and blog posts (Post table).
 * Next resolves every folder under (site)/ first, so this only receives slugs that no other route owns;
 * anything unknown is a 404.
 */
export async function generateStaticParams() {
  const [pages, posts] = await Promise.all([getContentSlugs(), getPosts()]);
  return [...new Set([...pages, ...posts.map((p) => p.slug)])].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = await getContentPage(slug);
  if (page) return { title: seoTitle(page.seoTitle || `${page.title} - ${SITE_NAME}`), description: seoDescription(page.seoDescription, page.body), alternates: { canonical: `/${slug}/` } };
  const post = await getPost(slug);
  if (post) {
    const title = seoTitle(post.seoTitle || `${post.title} - ${SITE_NAME}`);
    const description = seoDescription(post.seoDescription, post.excerpt, post.body);
    return { title, description, alternates: { canonical: `/${slug}/` }, openGraph: { title, description, type: "article", images: [post.cover || OG_IMAGE] } };
  }
  return { robots: { index: false } };
}

export default async function FlatSlugPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = await getContentPage(slug);
  if (page) {
    const hasH1 = /<h1[\s>]/i.test(page.body);
    // The crawl holds the old Gravity Forms iframe; the form replaces it in place (or follows the text if there is none).
    const form = FORM_BY_SLUG[slug];
    const [before, ...rest] = form ? page.body.split(/<iframe[\s\S]*?<\/iframe>/i) : [page.body];
    const after = rest.join("");
    const banner = BANNERS[slug];
    // the banner carries the heading, so the one in the text is dropped
    const text = banner ? before.replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, "") : before;
    const article = (
      <article className="rich mx-auto max-w-[1000px] px-5 py-12 md:px-8">
        {!hasH1 && !banner && <h1>{page.title}</h1>}
        <div className="contents" dangerouslySetInnerHTML={{ __html: clean(text) }} />
        {form && <SiteForm kind={form} />}
        {after && <div className="contents" dangerouslySetInnerHTML={{ __html: clean(after) }} />}
      </article>
    );
    if (banner) {
      return (
        <>
          <PageHero image={`/images/company/${banner[0]}.jpg`} title={page.title} text={banner[1]} />
          {article}
          {slug === "about-us" && (
            <>
              <AboutIntro link={false} />
              <MissionVision />
            </>
          )}
        </>
      );
    }
    if (!/coupon|nextdoor/.test(slug)) return article;
    const ended = (
      <div className="rich mx-auto max-w-[1000px] px-5 py-12 md:px-8">
        <h1>This coupon has ended</h1>
        <p>Our coupon offer ran through December 31.</p>
      </div>
    );
    return <CouponOnly fallback={ended}>{article}</CouponOnly>;
  }
  const post = await getPost(slug);
  if (post) return <PostView post={post} site={SITE} />;
  notFound();
}
