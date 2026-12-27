// Turns the drawn plates into web pictures and lists them in src/lib/image-manifest.json.
//   node scripts/lesson-plates/render.mjs OUTDIR && node scripts/lesson-plates/export.mjs OUTDIR [name...]
// Give a plate its own `version` when a published one changes: browsers keep these files for a long time.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { PLATES } from "./plates.mjs";

const VERSION = "v1";
const [from, ...only] = process.argv.slice(2);
if (!from) { console.error("Usage: node scripts/lesson-plates/export.mjs OUTDIR [name...]"); process.exit(2); }
const root = new URL("../../", import.meta.url).pathname, manifestPath = `${root}src/lib/image-manifest.json`;
mkdirSync(`${root}public/images/plates`, { recursive: true });
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

async function save(name, width, height, version) {
  const files = {};
  for (const [format, options] of [["webp", { quality: 82, effort: 6, smartSubsample: true }], ["avif", { quality: 60, effort: 7, chromaSubsampling: "4:4:4" }]]) {
    const url = `/images/plates/${name}-${version}-${width}.${format}`;
    await sharp(`${from}/${name}.png`).resize(width, height, { kernel: "lanczos3" })[format](options).toFile(`${root}public${url}`);
    files[format] = { url, width, bytes: statSync(`${root}public${url}`).size };
  }
  return files;
}

let total = 0;
for (const [name, plate] of Object.entries(PLATES)) {
  if (only.length && !only.includes(name)) continue;
  if (plate.share) { await sharp(`${from}/${name}.png`).jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(`${root}public/images/plates/${name}.jpg`); continue; }
  const version = plate.version ?? VERSION, portrait = Boolean(plate.width), widths = portrait ? [320, 440, 640, 960] : [400, 800, 1200];
  const sizes = [];
  for (const width of widths) sizes.push(await save(name, width, Math.round((width * (plate.height ?? 800)) / (plate.width ?? 1200)), version));
  console.log(name.padEnd(20), "avif", sizes.map((s) => s.avif.bytes).join(" / ").padEnd(26), "webp", sizes.map((s) => s.webp.bytes).join(" / "));
  total += sizes.reduce((sum, s) => sum + s.avif.bytes + s.webp.bytes, 0);
  if (portrait) continue; // the home page names its picture itself
  const entry = { name: `plate-${name}`, url: `/images/plates/${name}-${version}-1200.webp`, width: 1200, height: 800, alt: plate.alt, kind: "chart", variants: sizes.map((s) => s.webp), avif: sizes.map((s) => s.avif), ...(plate.replaces ? { previous_urls: [plate.replaces].flat() } : {}) };
  const at = manifest.findIndex((image) => image.name === entry.name);
  if (at < 0) manifest.push(entry); else manifest[at] = entry;
}
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log("total KB", Math.round(total / 1024));
