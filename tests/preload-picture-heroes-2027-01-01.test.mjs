// PageSpeed mobile on 1 Jan 2027: the hero picture of /pricing waited 690 ms before it started loading, because React
// preloads a priority <img> but not one inside <picture>. 74 pages had such a hero. ContentImage now names the picture's
// own files in a preload hint, for the screens on which the picture is shown.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../src/components/site/content-image.jsx", import.meta.url), "utf8");
const manifest = JSON.parse(readFileSync(new URL("../src/lib/image-manifest.json", import.meta.url), "utf8"));

test("a priority picture is preloaded with the same files, sizes and screens", () => {
  assert.match(source, /import \{ preload \} from "react-dom";/);
  const block = source.slice(source.indexOf("const files = asset?.avif"), source.indexOf("return <picture>"));
  assert.match(block, /if \(priority && files\?\.length\)/);
  assert.match(block, /as: "image"/);
  assert.match(block, /type: "image\/avif"/);
  assert.match(block, /imageSrcSet: files\.map\(\(v\) => `\$\{v\.url\} \$\{v\.width\}w`\)\.join\(", "\)/, "the same srcset as the AVIF source");
  assert.match(block, /imageSizes: sizes/);
  assert.match(block, /fetchPriority: "high"/);
  assert.match(block, /wideOnly \? \{ media: "\(min-width: 1024px\)" \}/, "a picture hidden on phones is not preloaded there");
  assert.match(source, /<source media="\(max-width: 1023px\)" srcSet=\{POINT\} \/>/, "the picture hides itself below the same width");
});

test("every picture in the manifest has files to preload", () => {
  for (const asset of manifest) assert.ok((asset.avif?.length ? asset.avif : asset.variants)?.length, asset.url);
});
