import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

// 22 Dec 2026: Search Console listed older articles as "Discovered - currently not indexed".
// Related links were planned over getPosts(50) while 94 articles were live, so the 44 oldest got
// no related link from any other article, and /blog reached them only after 7-9 "Next" clicks.
test("related-article links and the /learn page plan over every published article, not the newest 50", () => {
  const data = read("src/lib/site-data.js");
  const limit = Number(data.match(/export const ALL_POSTS_LIMIT = (\d+)/)?.[1]);
  assert.ok(limit >= 200, "the limit leaves room for growth");
  const post = read("src/app/(site)/blog/[slug]/page.jsx");
  assert.match(post, /getPosts\(ALL_POSTS_LIMIT\)/);
  assert.doesNotMatch(post, /getPosts\(50\)/);
  assert.match(read("src/app/(site)/learn/page.jsx"), /getPosts\(ALL_POSTS_LIMIT\)/);
});

test("with the full list every article receives related links (94 posts, oldest included)", async () => {
  const { relatedArticles } = await import("../src/lib/article-resources.js");
  const posts = Array.from({ length: 94 }, (_, i) => ({ slug: `post-${String(i).padStart(2, "0")}`, category: ["Hifz", "Tajweed", "Parents", "International"][i % 4], tags: [] }));
  const inbound = (pool) => {
    const counts = new Map(posts.map(p => [p.slug, 0]));
    for (const p of posts) relatedArticles(p, pool).forEach(x => counts.set(x.slug, counts.get(x.slug) + 1));
    return counts;
  };
  const before = inbound(posts.slice(0, 50)), after = inbound(posts);
  assert.ok([...before.values()].filter(n => n === 0).length > 0, "a 50-post pool leaves older posts without links");
  for (const [slug, n] of after) assert.ok(n >= 1, `${slug} gets at least one related link`);
});

test("the first /blog page links every article once, A to Z, with real links", () => {
  const index = read("src/components/site/blog-index.jsx");
  assert.match(index, /page === 1 \? getPosts\(ALL_POSTS_LIMIT\) : \[\]/, "only the first page loads the full list");
  assert.match(index, /data-blog-all-articles/);
  assert.match(index, /href=\{`\/blog\/\$\{post\.slug\}`\}/);
  assert.match(index, /localeCompare/, "sorted by title");
});
