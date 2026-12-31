import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { ARTICLE_CARDS } from "../src/lib/article-cards.js";
import { contentVisual } from "../src/lib/covers.js";

const manifest = JSON.parse(readFileSync(new URL("../src/lib/image-manifest.json", import.meta.url)));
test("article checklists replace their identified shared cover and keep new editor uploads", () => {
  const images = new Set();
  for (const [slug, { previous, title, steps }] of Object.entries(ARTICLE_CARDS)) {
    const visual = contentVisual({ slug, cover_url: "/images/plates/" + previous });
    assert.equal(visual.src, contentVisual({ slug }).src, slug);
    assert.ok(visual.alt.startsWith(title) && steps.every((step) => visual.alt.includes(step)), slug);
    const uploaded = contentVisual({ slug, cover_url: "/uploads/my-photo.webp", cover_alt: "Teacher at a desk" });
    assert.deepEqual(uploaded, { src: "/uploads/my-photo.webp", alt: "Teacher at a desk" });
    const asset = manifest.find(({ url }) => url === visual.src);
    assert.ok(asset, slug);
    assert.deepEqual([asset.width, asset.height], [1200, 800]);
    for (const variants of [asset.variants, asset.avif]) {
      assert.deepEqual(variants.map(({ width }) => width), [400, 800, 1200]);
      for (const { url, bytes } of variants) {
        assert.equal(statSync(new URL("../public" + url, import.meta.url)).size, bytes);
      }
    }
    images.add(visual.src);
  }
  assert.equal(images.size, Object.keys(ARTICLE_CARDS).length);
});
