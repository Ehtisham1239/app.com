import { ALL_POSTS_LIMIT, getPosts, getPublishedSlugs } from "@/lib/site-data";
import { shouldIncludeInSitemap } from "@/lib/seo";
import { FEED_HUB, articleFeed, latestChanges } from "@/lib/blog-seo";
import { SITE_URL } from "@/lib/config";

export const dynamic = "force-static";
export const revalidate = 3600;

// The 50 articles that changed last, new or rewritten. scripts/websub.mjs tells the hub when the feed has changed.
export async function GET() {
  const [posts, published] = await Promise.all([getPosts(ALL_POSTS_LIMIT), getPublishedSlugs()]);
  const eligible = new Set(published.posts.filter(post => shouldIncludeInSitemap(post, `/blog/${post.slug}`, SITE_URL)).map(post => post.slug));
  return new Response(articleFeed(latestChanges(posts.filter(post => eligible.has(post.slug))), SITE_URL), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
      Link: `<${FEED_HUB}>; rel="hub", <${SITE_URL}/blog/feed.xml>; rel="self"`,
    },
  });
}
