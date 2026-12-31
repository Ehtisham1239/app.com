// Turns the drawn plates into web pictures and lists them in src/lib/image-manifest.json.
//   node scripts/lesson-plates/render.mjs OUTDIR && node scripts/lesson-plates/export.mjs OUTDIR [name...]
// Give a plate its own `version` when a published one changes: browsers keep these files for a long time.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { PLATES } from "./plates.mjs";

const VERSION = "v1";
const [from, ...only] = process.argv.slice(2);
if (!from) { console.error("Usage: node scripts/lesson-plates/export.mjs OUTDIR [name...]"); process.exit(2); }
const root = fileURLToPath(new URL("../../", import.meta.url)), manifestPath = `${root}src/lib/image-manifest.json`;
mkdirSync(`${root}public/images/plates`, { recursive: true });
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

const OPTIONS = { webp: { quality: 82, effort: 6, smartSubsample: true }, avif: { quality: 60, effort: 7, chromaSubsampling: "4:4:4" } };
async function save(name, version, format, width, light) {
  const url = `/images/plates/${name}-${version}-${width}.${format}`;
  await sharp(`${from}/${name}.png`).resize({ width, kernel: "lanczos3" })[format]({ ...OPTIONS[format], ...(light ? { quality: light[format], effort: 5 } : {}) }).toFile(`${root}public${url}`);
  return { url, width, bytes: statSync(`${root}public${url}`).size };
}

let total = 0;
for (const [name, plate] of Object.entries(PLATES)) {
  if (only.length && !only.includes(name)) continue;
  if (plate.share) { await sharp(`${from}/${name}.png`).jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(`${root}public/images/plates/${name}.jpg`); continue; }
  const version = plate.version ?? VERSION, portrait = Boolean(plate.width) && !plate.grow, widths = portrait ? [320, 440, 640, 960] : [400, 800, 1200];
  // The surah pages have 67 pictures of their own, so each of those comes in few sizes (`files`) and lighter (`quality`).
  const plan = plate.files ?? { avif: widths, webp: widths }, saved = { avif: [], webp: [] };
  for (const format of ["avif", "webp"]) for (const width of plan[format]) saved[format].push(await save(name, version, format, width, plate.quality));
  console.log(name.padEnd(20), "avif", saved.avif.map((s) => s.bytes).join(" / ").padEnd(26), "webp", saved.webp.map((s) => s.bytes).join(" / "));
  total += [...saved.avif, ...saved.webp].reduce((sum, s) => sum + s.bytes, 0);
  if (portrait) continue; // the home page names its picture itself
  const entry = { name: `plate-${name}`, url: `/images/plates/${name}-${version}-1200.webp`, width: 1200, height: plate.grow ? (await sharp(`${from}/${name}.png`).metadata()).height : 800, alt: plate.alt, kind: "chart", variants: saved.webp, avif: saved.avif, ...(plate.replaces ? { previous_urls: [plate.replaces].flat() } : {}) };
  const at = manifest.findIndex((image) => image.name === entry.name);
  if (at < 0) manifest.push(entry); else manifest[at] = entry;
}
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log("total KB", Math.round(total / 1024));
